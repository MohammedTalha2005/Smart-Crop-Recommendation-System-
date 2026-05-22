import os
import random
import numpy as np
import pandas as pd
import torch
from flask import Flask, request, jsonify, render_template

app = Flask(__name__, template_folder='templates', static_folder='static')

# ==========================================
# DEVICE SETUP & DATA INITIALIZATION
# ==========================================
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
print(f"Flask App using PyTorch device: {device}")

# Load crop dataset
df = pd.read_csv("crop_data.csv")
features = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]

# Calculate min-max boundaries for normalization
min_max = {}
for col in features:
    min_max[col] = (float(df[col].min()), float(df[col].max()))

# Normalize dataset for profiles
df_norm = df.copy()
for col in features:
    df_norm[col] = (df[col] - min_max[col][0]) / (min_max[col][1] - min_max[col][0])

# Create crop profiles (mean values per crop)
crop_profiles_df = df_norm.groupby("label").mean()
crops = list(crop_profiles_df.index)
crop_to_idx = {crop: i for i, crop in enumerate(crops)}
idx_to_crop = {i: crop for i, crop in enumerate(crops)}

# Convert crop profiles to a tensor
crop_profiles_tensor = torch.tensor(crop_profiles_df[features].values, dtype=torch.float32).to(device)

# Weight vectors for parameter fitness calculation
weights = torch.tensor([0.20, 0.15, 0.15, 0.18, 0.12, 0.10, 0.10], dtype=torch.float32).to(device)

# GA Parameters
POP_SIZE = 100
GENERATIONS = 100
MUTATION_RATE = 0.01
CROSSOVER_RATE = 0.85
ELITE_COUNT = 2

# ==========================================
# FITNESS & GA FUNCTIONS
# ==========================================
def calculate_fitness_vectorized(population_indices, input_vector_tensor):
    """
    Calculates fitness for a batch of population indices (crops).
    Fitness = 1 / (1 + weighted_euclidean_distance)
    """
    refs = crop_profiles_tensor[population_indices]
    diff = (input_vector_tensor - refs) ** 2
    distance = torch.sqrt(torch.sum(weights * diff, dim=1))
    return 1 / (1 + distance)

def initialize_population():
    return [random.randint(0, len(crops) - 1) for _ in range(POP_SIZE)]

def selection(population, fitnesses):
    selected = []
    fitnesses_np = fitnesses.cpu().numpy()
    for _ in range(POP_SIZE):
        i, j, k = random.sample(range(len(population)), 3)
        best_idx = max([i, j, k], key=lambda x: fitnesses_np[x])
        selected.append(population[best_idx])
    return selected

def crossover(parent1, parent2):
    if random.random() < CROSSOVER_RATE:
        return parent1 if random.random() < 0.5 else parent2
    return parent1

def mutate(crop_idx):
    if random.random() < MUTATION_RATE:
        return random.randint(0, len(crops) - 1)
    return crop_idx

def run_genetic_algorithm(input_vector):
    """
    Evolves a population over 100 generations to find the best crop suggestion.
    Tracks best fitness per generation for charting.
    """
    input_vector_tensor = torch.tensor(input_vector, dtype=torch.float32).to(device)
    population = initialize_population()
    
    # Store evolution progression
    fitness_history = []

    for generation in range(GENERATIONS):
        pop_tensor = torch.tensor(population, dtype=torch.long).to(device)
        fitnesses = calculate_fitness_vectorized(pop_tensor, input_vector_tensor)

        fitnesses_cpu = fitnesses.cpu().numpy()
        sorted_indices = np.argsort(fitnesses_cpu)[::-1]
        
        # Track the absolute best score in this generation
        best_fitness = float(fitnesses_cpu[sorted_indices[0]])
        fitness_history.append(best_fitness)

        sorted_pop = [population[i] for i in sorted_indices]

        # Elitism
        new_population = sorted_pop[:ELITE_COUNT]

        selected = selection(population, fitnesses)

        while len(new_population) < POP_SIZE:
            p1 = random.choice(selected)
            p2 = random.choice(selected)
            child = crossover(p1, p2)
            child = mutate(child)
            new_population.append(child)

        population = new_population

    # Calculate final scores
    pop_tensor = torch.tensor(population, dtype=torch.long).to(device)
    final_fitnesses = calculate_fitness_vectorized(pop_tensor, input_vector_tensor)
    best_idx = torch.argmax(final_fitnesses).item()

    return idx_to_crop[population[best_idx]], float(final_fitnesses[best_idx].item()), fitness_history

def get_top_3(input_vector):
    """Calculates scores for all crops and grabs the top 3 recommendations."""
    input_vector_tensor = torch.tensor(input_vector, dtype=torch.float32).to(device)
    
    all_indices = torch.arange(len(crops), dtype=torch.long).to(device)
    scores = calculate_fitness_vectorized(all_indices, input_vector_tensor)
    
    top_scores, top_indices = torch.topk(scores, 3)
    
    results = []
    for i in range(3):
        results.append({
            "crop": idx_to_crop[top_indices[i].item()],
            "score": float(top_scores[i].item())
        })
    return results

# ==========================================
# FLASK WEB INTERFACE & ENDPOINTS
# ==========================================
@app.route('/')
def home():
    return render_template('index.html')

@app.route('/api/recommend', methods=['POST'])
def recommend():
    try:
        data = request.get_json() or {}
        
        # Gather inputs
        N = float(data.get('N', 0))
        P = float(data.get('P', 0))
        K = float(data.get('K', 0))
        temp = float(data.get('temperature', 0))
        humidity = float(data.get('humidity', 0))
        ph = float(data.get('ph', 0))
        rainfall = float(data.get('rainfall', 0))
        
        raw_inputs = [N, P, K, temp, humidity, ph, rainfall]
        
        # Normalize the input vectors using original min-max ranges
        normalized_inputs = []
        for val, f_name in zip(raw_inputs, features):
            f_min, f_max = min_max[f_name]
            # Avoid division by zero
            norm_val = (val - f_min) / (f_max - f_min) if f_max != f_min else 0.0
            # Clip between 0 and 1
            norm_val = max(0.0, min(1.0, norm_val))
            normalized_inputs.append(norm_val)

        # Run Genetic Algorithm
        best_crop, best_score, fitness_history = run_genetic_algorithm(normalized_inputs)
        
        # Get Top 3 Rankings
        top_3 = get_top_3(normalized_inputs)
        
        return jsonify({
            "success": True,
            "best_crop": best_crop,
            "confidence": best_score,
            "top_recommendations": top_3,
            "fitness_history": fitness_history
        })
        
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 400

if __name__ == '__main__':
    # Run locally on port 5000
    app.run(debug=True, host='0.0.0.0', port=5000)
