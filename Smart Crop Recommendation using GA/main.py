import pandas as pd
import numpy as np
import random
import torch

# =========================
# DEVICE SETUP (CUDA)
# =========================
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
print(f"Using device: {device}")

# =========================
# LOAD DATASET
# =========================
df = pd.read_csv("crop_data.csv")

features = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]

# Store original min-max BEFORE normalization
min_max = {}
for col in features:
    min_val = df[col].min()
    max_val = df[col].max()
    min_max[col] = (min_val, max_val)

# Normalize dataset
for col in features:
    df[col] = (df[col] - min_max[col][0]) / (min_max[col][1] - min_max[col][0])

# Create crop profiles (mean values per crop)
crop_profiles_df = df.groupby("label").mean()
crops = list(crop_profiles_df.index)
crop_to_idx = {crop: i for i, crop in enumerate(crops)}
idx_to_crop = {i: crop for i, crop in enumerate(crops)}

# Convert profiles to PyTorch tensor
crop_profiles_tensor = torch.tensor(crop_profiles_df.values, dtype=torch.float32).to(device)

# =========================
# FITNESS FUNCTION (Vectorized)
# =========================
weights = torch.tensor([0.20, 0.15, 0.15, 0.18, 0.12, 0.10, 0.10], dtype=torch.float32).to(device)

def calculate_fitness_vectorized(population_indices, input_vector_tensor):
    """
    Calculates fitness for a batch of individuals (crop indices).
    """
    # population_indices: (POP_SIZE,)
    # input_vector_tensor: (7,)
    
    # Get reference profiles for the population
    # refs: (POP_SIZE, 7)
    refs = crop_profiles_tensor[population_indices]
    
    # Calculate weighted squared distance
    # diff: (POP_SIZE, 7)
    diff = (input_vector_tensor - refs) ** 2
    distance = torch.sqrt(torch.sum(weights * diff, dim=1))
    
    return 1 / (1 + distance)

# =========================
# GENETIC ALGORITHM (Optimized for Tensors)
# =========================
POP_SIZE = 100
GENERATIONS = 100
MUTATION_RATE = 0.01
CROSSOVER_RATE = 0.85
ELITE_COUNT = 2

def initialize_population():
    # Return indices instead of strings for efficiency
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

def genetic_algorithm(input_vector):
    input_vector_tensor = torch.tensor(input_vector, dtype=torch.float32).to(device)
    population = initialize_population()

    for generation in range(GENERATIONS):
        pop_tensor = torch.tensor(population, dtype=torch.long).to(device)
        fitnesses = calculate_fitness_vectorized(pop_tensor, input_vector_tensor)

        # Sort population by fitness (move back to CPU for sorting logic)
        fitnesses_cpu = fitnesses.cpu().numpy()
        sorted_indices = np.argsort(fitnesses_cpu)[::-1]
        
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

    # Final best crop
    pop_tensor = torch.tensor(population, dtype=torch.long).to(device)
    final_fitnesses = calculate_fitness_vectorized(pop_tensor, input_vector_tensor)
    best_idx = torch.argmax(final_fitnesses).item()

    return idx_to_crop[population[best_idx]], final_fitnesses[best_idx].item()

# =========================
# TOP 3 CROPS (Optimized)
# =========================
def get_top_3(input_vector):
    input_vector_tensor = torch.tensor(input_vector, dtype=torch.float32).to(device)
    
    # Calculate fitness for ALL crops at once
    all_indices = torch.arange(len(crops), dtype=torch.long).to(device)
    scores = calculate_fitness_vectorized(all_indices, input_vector_tensor)
    
    # Get top 3
    top_scores, top_indices = torch.topk(scores, 3)
    
    results = []
    for i in range(3):
        results.append((idx_to_crop[top_indices[i].item()], top_scores[i].item()))

    return results

# =========================
# USER INPUT
# =========================
def get_user_input():
    print("\nEnter Soil & Climate Data:\n")

    try:
        N = float(input("Nitrogen: "))
        P = float(input("Phosphorus: "))
        K = float(input("Potassium: "))
        temp = float(input("Temperature: "))
        humidity = float(input("Humidity: "))
        ph = float(input("pH: "))
        rainfall = float(input("Rainfall: "))
    except ValueError:
        print("Invalid input. Using default values for testing.")
        return np.zeros(len(features))

    input_data = np.array([N, P, K, temp, humidity, ph, rainfall])

    # Normalize input using ORIGINAL min-max
    for i, col in enumerate(features):
        min_val, max_val = min_max[col]
        input_data[i] = (input_data[i] - min_val) / (max_val - min_val)

    return input_data

# =========================
# MAIN
# =========================
if __name__ == "__main__":
    user_input = get_user_input()

    # GA gives best crop
    best_crop, best_score = genetic_algorithm(user_input)

    # Ranking gives top 3
    top3 = get_top_3(user_input)

    print("\nFINAL RESULT:\n")
    print(f"Best Crop (GA): {best_crop}  --> Confidence: {round(best_score * 100, 2)}%\n")

    print("Top 3 Crop Recommendations:\n")
    for i, (crop, score) in enumerate(top3, start=1):
        print(f"{i}. {crop}  -->  Confidence: {round(score * 100, 2)}%")