# Number Analyzer - Control Structures Challenge

## Serve the Website that the JavaScript Runs In

1. Using your IDE's built-in terminal or your regular terminal at the challenge directory, install project dependencies with the following command:
```bash
npm install
```

2. Start up the local dev server with the following command:
```bash
npm run dev
```

3. Visit the url output in the terminal after running the command to see the site. (Usually __http://localhost:5173__ if that port isn't already in use.)

4. That's it! You can work in the project files like normal to meet the requirements of the challenge

---

## Challenge Description

In this challenge, you'll create a program that analyzes a list of numbers using conditionals and loops. You'll perform various calculations and generate a report based on the numbers.

Complete all tasks in `/src/main.js`.

## Requirements

### 1. Number List:
* Create an array called `numbers` with the following values: `[23, 54, 32, 87, 47, 15, 98, 6, 63, 41]`

### 2. Even/Odd Counter:
* Use a loop to count how many even and odd numbers are in the `numbers` array
* Log the results
```
Even numbers: [count]
Odd numbers: [count]
```

### 3. Range Classifier:
* Use a loop and conditionals to classify each number as:
  * "Low" if it's less than 30
  * "Medium" if it's between 30 and 70 (inclusive)
  * "High" if it's above 70
* Count how many numbers fall into each category
* Log the results
```
Low numbers: [count]
Medium numbers: [count]
High numbers: [count]
```

### 4. Sum and Average:
* Calculate the sum of all numbers in the array
* Calculate the average (mean) of the numbers
* Round the average to two decimal places
* Log the results
```
Sum: [sum]
Average: [average]
```

## What to Expect

Your output should look like this:
```
Even numbers: 4
Odd numbers: 6
Low numbers: 3
Medium numbers: 5
High numbers: 2
Sum: 466
Average: 46.60
```

💡 HINT: Remember to use appropriate loop structures (`for` or `while`) and conditional statements (`if-else`) to implement the required logic. Pay attention to the initial value, condition, and increment of your loops.

---

## Explication des consignes

### 📊 **1. Number List (Liste de nombres)**
- Crée un tableau nommé `numbers` avec les valeurs données
- C'est ton jeu de données de départ

**Code** :
```javascript
const numbers = [23, 54, 32, 87, 47, 15, 98, 6, 63, 41]
```

---

### ⚖️ **2. Even/Odd Counter (Compteur pair/impair)**

#### Objectif :
Compter combien de nombres **pairs** et **impairs** il y a dans le tableau

#### Comment faire :
- Utilise une **boucle** pour parcourir chaque élément du tableau
- Pour chaque nombre, vérifie s'il est pair ou impair avec l'opérateur **modulo** (`%`)
- Un nombre est **pair** si `nombre % 2 === 0`
- Un nombre est **impair** si `nombre % 2 !== 0` (ou `=== 1`)

#### Stratégie :
1. Crée deux compteurs : `evenCount = 0` et `oddCount = 0`
2. Pour chaque nombre dans le tableau :
   - Si pair → incrémente `evenCount`
   - Si impair → incrémente `oddCount`
3. Affiche les résultats

**Exemple de structure** :
```javascript
let evenCount = 0
let oddCount = 0

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    evenCount++
  } else {
    oddCount++
  }
}

console.log(`Even numbers: ${evenCount}`)
console.log(`Odd numbers: ${oddCount}`)
```

**Résultat attendu** :
- Pairs : 4 (54, 32, 98, 6)
- Impairs : 6 (23, 87, 47, 15, 63, 41)

---

### 📏 **3. Range Classifier (Classification par plage)**

#### Objectif :
Classifier chaque nombre dans une des trois catégories selon sa valeur

#### Les catégories :
- **Low** (Bas) : nombre < 30
- **Medium** (Moyen) : 30 ≤ nombre ≤ 70
- **High** (Haut) : nombre > 70

#### Comment faire :
1. Crée trois compteurs : `lowCount = 0`, `mediumCount = 0`, `highCount = 0`
2. Pour chaque nombre dans le tableau :
   - Si `nombre < 30` → incrémente `lowCount`
   - Sinon si `nombre >= 30 ET nombre <= 70` → incrémente `mediumCount`
   - Sinon (donc `nombre > 70`) → incrémente `highCount`
3. Affiche les résultats

**Exemple de structure** :
```javascript
let lowCount = 0
let mediumCount = 0
let highCount = 0

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] < 30) {
    lowCount++
  } else if (numbers[i] >= 30 && numbers[i] <= 70) {
    mediumCount++
  } else {
    highCount++
  }
}

console.log(`Low numbers: ${lowCount}`)
console.log(`Medium numbers: ${mediumCount}`)
console.log(`High numbers: ${highCount}`)
```

**Résultat attendu** :
- Low : 3 (23, 15, 6)
- Medium : 5 (54, 32, 47, 63, 41)
- High : 2 (87, 98)

---

### 🧮 **4. Sum and Average (Somme et moyenne)**

#### Objectif :
Calculer la somme totale et la moyenne de tous les nombres

#### Comment faire :

##### a) Calculer la somme :
1. Crée une variable `sum = 0`
2. Pour chaque nombre dans le tableau :
   - Ajoute le nombre à `sum`
3. Affiche la somme

**Exemple** :
```javascript
let sum = 0

for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i]
}

console.log(`Sum: ${sum}`)
```

##### b) Calculer la moyenne :
- **Formule** : moyenne = somme ÷ nombre d'éléments
- `average = sum / numbers.length`

##### c) Arrondir à 2 décimales :
Utilise la méthode **`.toFixed(2)`** qui arrondit et formate en chaîne avec 2 décimales

**Exemple** :
```javascript
const average = sum / numbers.length
console.log(`Average: ${average.toFixed(2)}`)
```

**Résultat attendu** :
- Sum : 466 (23+54+32+87+47+15+98+6+63+41)
- Average : 46.60 (466 ÷ 10)

---

## Récapitulatif des concepts :

| Concept | Utilisation | Exemple |
|---------|-------------|---------|
| Boucle `for` | Parcourir un tableau | `for (let i = 0; i < array.length; i++)` |
| Modulo `%` | Tester pair/impair | `nombre % 2 === 0` |
| `if-else if-else` | Classifier en catégories | Multiple conditions |
| Incrémentation | Compter | `count++` |
| `.length` | Taille du tableau | `numbers.length` |
| `.toFixed(n)` | Arrondir à n décimales | `number.toFixed(2)` |

---

## Structure du code attendu
```javascript
// 1. Number List
const numbers = [23, 54, 32, 87, 47, 15, 98, 6, 63, 41]

// 2. Even/Odd Counter
let evenCount = 0
let oddCount = 0

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    evenCount++
  } else {
    oddCount++
  }
}

console.log(`Even numbers: ${evenCount}`)
console.log(`Odd numbers: ${oddCount}`)

// 3. Range Classifier
let lowCount = 0
let mediumCount = 0
let highCount = 0

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] < 30) {
    lowCount++
  } else if (numbers[i] >= 30 && numbers[i] <= 70) {
    mediumCount++
  } else {
    highCount++
  }
}

console.log(`Low numbers: ${lowCount}`)
console.log(`Medium numbers: ${mediumCount}`)
console.log(`High numbers: ${highCount}`)

// 4. Sum and Average
let sum = 0

for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i]
}

const average = sum / numbers.length

console.log(`Sum: ${sum}`)
console.log(`Average: ${average.toFixed(2)}`)
```

---

## Points clés à retenir :

- ✅ Utilise des **boucles `for`** pour parcourir le tableau
- ✅ Utilise le **modulo `%`** pour tester pair/impair
- ✅ Utilise **`if-else if-else`** pour classifier
- ✅ Pense à **initialiser tes compteurs à 0**
- ✅ N'oublie pas **`.toFixed(2)`** pour arrondir la moyenne
- ✅ La condition "between 30 and 70 (inclusive)" signifie `>= 30 && <= 70`

Bonne analyse ! 📊