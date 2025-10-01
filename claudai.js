import React, { useState } from 'react';
import { Book, Code, CheckCircle, FileText, Laptop, Download, ChevronRight, Play, Award } from 'lucide-react';

const L1Module1Complete = () => {
  const [activeSection, setActiveSection] = useState('presentation');
  const [activeLesson, setActiveLesson] = useState(0);
  const [showSolution, setShowSolution] = useState({});

  const sections = [
    { id: 'presentation', name: 'Présentation', icon: FileText },
    { id: 'cours', name: 'Cours Détaillé', icon: Book },
    { id: 'exercices', name: 'Exercices', icon: Code },
    { id: 'tp', name: 'TP Pratiques', icon: Laptop },
    { id: 'projet', name: 'Projet Final', icon: Award }
  ];

  const lessons = [
    {
      title: "1. Installation & Environnement",
      content: "Installation de Python, choix de l'IDE (VS Code, PyCharm, Jupyter), premier programme.",
      code: `# mon_premier_programme.py
print("Bienvenue dans le monde de Python!")
print("Python est simple, puissant et utilisé en IA")
print("2 + 2 =", 2 + 2)`
    },
    {
      title: "2. Variables & Types",
      content: "Variables, types de données (int, float, str, bool), conversion de types.",
      code: `nom = "Alice"
age = 25
taille = 1.68
est_etudiant = True

print("Nom:", nom)
print("Type:", type(nom))

prix_ht = 100
tva = 0.2
prix_ttc = prix_ht * (1 + tva)
print(f"Prix TTC: {prix_ttc}€")`
    },
    {
      title: "3. Opérateurs",
      content: "Opérateurs arithmétiques, comparaison, logiques.",
      code: `a = 10
b = 3

print(f"{a} + {b} = {a + b}")
print(f"{a} ** {b} = {a ** b}")

age = 20
peut_voter = age >= 18
print(f"Peut voter: {peut_voter}")`
    },
    {
      title: "4. Conditions (if/elif/else)",
      content: "Structure conditionnelle, conditions composées avec and/or/not.",
      code: `age = int(input("Votre âge: "))

if age < 18:
    print("Vous êtes mineur")
elif age < 65:
    print("Vous êtes adulte")
else:
    print("Vous êtes senior")

note = 15
if note >= 10:
    print("Admis!")
else:
    print("Non admis")`
    },
    {
      title: "5. Boucles (for & while)",
      content: "Boucle for avec range(), boucle while, break et continue.",
      code: `# Boucle FOR
for i in range(1, 6):
    print(i)

# Table de multiplication
n = 7
for i in range(1, 11):
    print(f"{n} x {i} = {n * i}")

# Boucle WHILE
compteur = 5
while compteur > 0:
    print(compteur)
    compteur -= 1
print("Décollage!")`
    },
    {
      title: "6. Fonctions",
      content: "Définition, paramètres, retour, portée des variables.",
      code: `def saluer(nom):
    print(f"Bonjour {nom}!")

def calculer_carre(n):
    return n ** 2

def calculer_imc(poids, taille):
    imc = poids / (taille ** 2)
    return round(imc, 2)

resultat = calculer_carre(5)
print(f"5² = {resultat}")

mon_imc = calculer_imc(70, 1.75)
print(f"IMC: {mon_imc}")`
    }
  ];

  const exercises = [
    {
      title: "Exercice 1: Calcul Prix TTC",
      description: "Calculer le prix TTC à partir du prix HT et taux TVA",
      difficulty: "Facile",
      starter: `prix_ht = float(input("Prix HT: "))
taux_tva = float(input("Taux TVA: "))
# Calculer et afficher le prix TTC`,
      solution: `prix_ht = float(input("Prix HT: "))
taux_tva = float(input("Taux TVA: "))
prix_ttc = prix_ht * (1 + taux_tva / 100)
print(f"Prix TTC: {prix_ttc}€")`
    },
    {
      title: "Exercice 2: Pair ou Impair",
      description: "Déterminer si un nombre est pair ou impair",
      difficulty: "Facile",
      starter: `nombre = int(input("Entrez un nombre: "))
# Vérifier si pair ou impair`,
      solution: `nombre = int(input("Entrez un nombre: "))
if nombre % 2 == 0:
    print(f"{nombre} est pair")
else:
    print(f"{nombre} est impair")`
    },
    {
      title: "Exercice 3: Multiples de 7",
      description: "Afficher tous les multiples de 7 entre 1 et 100",
      difficulty: "Moyen",
      starter: `# Afficher les multiples de 7`,
      solution: `for i in range(7, 101, 7):
    print(i, end=" ")`
    },
    {
      title: "Exercice 4: Conversion Température",
      description: "Fonction qui convertit Celsius en Fahrenheit",
      difficulty: "Moyen",
      starter: `def celsius_vers_fahrenheit(celsius):
    # Formule: F = C × 9/5 + 32
    pass`,
      solution: `def celsius_vers_fahrenheit(celsius):
    fahrenheit = celsius * 9/5 + 32
    return round(fahrenheit, 2)

print(f"0°C = {celsius_vers_fahrenheit(0)}°F")
print(f"100°C = {celsius_vers_fahrenheit(100)}°F")`
    }
  ];

  const tpList = [
    {
      title: "TP1: Calculatrice Simple",
      duree: "2h",
      objectif: "Créer une calculatrice avec +, -, *, /",
      code: `def calculatrice():
    while True:
        num1 = float(input("Premier nombre: "))
        num2 = float(input("Deuxième nombre: "))
        
        print("1. Addition  2. Soustraction")
        print("3. Multiplication  4. Division")
        
        choix = input("Choix: ")
        
        if choix == "1":
            print(f"Résultat: {num1 + num2}")
        elif choix == "2":
            print(f"Résultat: {num1 - num2}")
        elif choix == "3":
            print(f"Résultat: {num1 * num2}")
        elif choix == "4":
            if num2 != 0:
                print(f"Résultat: {num1 / num2}")
            else:
                print("Division par zéro!")
        
        if input("Continuer? (o/n): ") != 'o':
            break

calculatrice()`
    },
    {
      title: "TP2: Jeu de Devinette",
      duree: "2h",
      objectif: "Deviner un nombre entre 1 et 100",
      code: `import random

def jeu_devinette():
    secret = random.randint(1, 100)
    tentatives = 0
    
    print("Devinez le nombre (1-100)")
    
    while tentatives < 10:
        guess = int(input("Votre essai: "))
        tentatives += 1
        
        if guess == secret:
            print(f"Bravo! Trouvé en {tentatives} coups")
            return
        elif guess < secret:
            print("Plus grand!")
        else:
            print("Plus petit!")
    
    print(f"Perdu! C'était {secret}")

jeu_devinette()`
    },
    {
      title: "TP3: Gestionnaire de Notes",
      duree: "3h",
      objectif: "Gérer des notes avec moyenne et statistiques",
      code: `notes = []

def ajouter_note():
    matiere = input("Matière: ")
    note = float(input("Note /20: "))
    notes.append({"matiere": matiere, "note": note})
    print("Note ajoutée!")

def calculer_moyenne():
    if notes:
        moy = sum(n['note'] for n in notes) / len(notes)
        print(f"Moyenne: {moy:.2f}/20")
    else:
        print("Aucune note!")

def afficher_statistiques():
    if notes:
        valeurs = [n['note'] for n in notes]
        print(f"Moyenne: {sum(valeurs)/len(valeurs):.2f}")
        print(f"Meilleure: {max(valeurs)}")
        print(f"Pire: {min(valeurs)}")

while True:
    print("\\n1. Ajouter  2. Moyenne  3. Stats  4. Quitter")
    choix = input("Choix: ")
    
    if choix == "1":
        ajouter_note()
    elif choix == "2":
        calculer_moyenne()
    elif choix == "3":
        afficher_statistiques()
    elif choix == "4":
        break`
    }
  ];

  const renderPresentation = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 rounded-xl text-white">
        <h1 className="text-4xl font-bold mb-2">L1 Module 1</h1>
        <h2 className="text-2xl mb-4">Fondamentaux de Python</h2>
        <p className="text-lg">Année Scolaire 2025-2026 • MohPython</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
          <div className="text-3xl mb-2">📚</div>
          <h3 className="font-bold text-lg mb-2">6 Leçons</h3>
          <p className="text-sm text-gray-600">De l'installation aux fonctions</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <div className="text-3xl mb-2">💻</div>
          <h3 className="font-bold text-lg mb-2">3 TP Pratiques</h3>
          <p className="text-sm text-gray-600">Projets réels avec solutions</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
          <div className="text-3xl mb-2">🎯</div>
          <h3 className="font-bold text-lg mb-2">1 Projet Final</h3>
          <p className="text-sm text-gray-600">Système de gestion complet</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-bold mb-4">🎯 Objectifs du Module</h3>
        <ul className="space-y-2">
          <li className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
            <span>Maîtriser les bases de la programmation Python</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
            <span>Comprendre les structures de contrôle et les fonctions</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
            <span>Être capable de créer des programmes interactifs</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
            <span>Préparer les bases pour le Machine Learning en L2</span>
          </li>
        </ul>
      </div>

      <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
        <p className="font-semibold">📌 Prérequis</p>
        <p className="text-sm mt-1">Aucun ! Ce module est conçu pour les débutants complets.</p>
      </div>
    </div>
  );

  const renderCours = () => (
    <div className="space-y-4">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {lessons.map((lesson, idx) => (
          <button
            key={idx}
            onClick={() => setActiveLesson(idx)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
              activeLesson === idx
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 hover:bg-gray-300'
            }`}
          >
            Leçon {idx + 1}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">{lessons[activeLesson].title}</h2>
        <div className="prose max-w-none mb-6">
          <p className="text-gray-700">{lessons[activeLesson].content}</p>
        </div>
        
        <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
          <div className="flex items-center gap-2 mb-2 text-sm text-gray-400">
            <Code className="w-4 h-4" />
            <span>Python</span>
          </div>
          <pre className="text-sm"><code>{lessons[activeLesson].code}</code></pre>
        </div>

        <div className="flex justify-between mt-4">
          <button
            onClick={() => setActiveLesson(Math.max(0, activeLesson - 1))}
            disabled={activeLesson === 0}
            className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50"
          >
            ← Précédent
          </button>
          <button
            onClick={() => setActiveLesson(Math.min(lessons.length - 1, activeLesson + 1))}
            disabled={activeLesson === lessons.length - 1}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
          >
            Suivant →
          </button>
        </div>
      </div>
    </div>
  );

  const renderExercises = () => (
    <div className="space-y-4">
      {exercises.map((ex, idx) => (
        <div key={idx} className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold">{ex.title}</h3>
              <p className="text-gray-600 mt-1">{ex.description}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm ${
              ex.difficulty === 'Facile' ? 'bg-green-100 text-green-700' :
              ex.difficulty === 'Moyen' ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
            }`}>
              {ex.difficulty}
            </span>
          </div>

          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-4">
            <pre className="text-sm"><code>{ex.starter}</code></pre>
          </div>

          <button
            onClick={() => setShowSolution({...showSolution, [idx]: !showSolution[idx]})}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            <Play className="w-4 h-4" />
            {showSolution[idx] ? 'Masquer' : 'Voir'} la solution
          </button>

          {showSolution[idx] && (
            <div className="mt-4 bg-green-50 border-l-4 border-green-500 p-4 rounded">
              <p className="font-semibold mb-2">Solution:</p>
              <div className="bg-gray-900 text-gray-100 p-4 rounded">
                <pre className="text-sm"><code>{ex.solution}</code></pre>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const renderTP = () => (
    <div className="space-y-4">
      {tpList.map((tp, idx) => (
        <div key={idx} className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold">{tp.title}</h3>
              <p className="text-gray-600 mt-1">{tp.objectif}</p>
            </div>
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
              {tp.duree}
            </span>
          </div>

          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
            <pre className="text-sm"><code>{tp.code}</code></pre>
          </div>
        </div>
      ))}
    </div>
  );

  const renderProjet = () => (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 rounded-lg mb-6">
        <h2 className="text-3xl font-bold mb-2">Projet Final</h2>
        <p className="text-lg">Système de Gestion de Contacts</p>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-bold mb-3">🎯 Objectifs</h3>
          <ul className="space-y-2">
            <li className="flex gap-2"><span>✓</span> Ajouter, modifier, supprimer des contacts</li>
            <li className="flex gap-2"><span>✓</span> Rechercher un contact par nom</li>
            <li className="flex gap-2"><span>✓</span> Afficher tous les contacts triés</li>
            <li className="flex gap-2"><span>✓</span> Interface menu intuitive</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-3">📋 Compétences Évaluées</h3>
          <div className="grid md:grid-cols-2 gap-2">
            <div className="bg-blue-50 p-3 rounded">Variables & types</div>
            <div className="bg-green-50 p-3 rounded">Conditions if/else</div>
            <div className="bg-yellow-50 p-3 rounded">Boucles for/while</div>
            <div className="bg-purple-50 p-3 rounded">Fonctions</div>
            <div className="bg-pink-50 p-3 rounded">Listes & dictionnaires</div>
            <div className="bg-orange-50 p-3 rounded">Organisation du code</div>
          </div>
        </div>

        <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
          <pre className="text-sm"><code>{`# PROJET FINAL - Gestion de Contacts
contacts = []

def afficher_menu():
    print("\\n=== GESTION DE CONTACTS ===")
    print("1. Ajouter un contact")
    print("2. Afficher tous les contacts")
    print("3. Rechercher un contact")
    print("4. Supprimer un contact")
    print("5. Quitter")

def ajouter_contact():
    nom = input("Nom: ")
    tel = input("Téléphone: ")
    email = input("Email: ")
    contacts.append({"nom": nom, "tel": tel, "email": email})
    print(f"✓ Contact '{nom}' ajouté!")

def afficher_contacts():
    if not contacts:
        print("Aucun contact")
        return
    for i, c in enumerate(contacts, 1):
        print(f"\\n{i}. {c['nom']}")
        print(f"   📞 {c['tel']}")
        print(f"   📧 {c['email']}")

def rechercher_contact():
    recherche = input("Rechercher: ").lower()
    resultats = [c for c in contacts if recherche in c['nom'].lower()]
    if resultats:
        for c in resultats:
            print(f"\\n• {c['nom']} - {c['tel']}")
    else:
        print("Aucun résultat")

# Programme principal
while True:
    afficher_menu()
    choix = input("Choix: ")
    
    if choix == "1":
        ajouter_contact()
    elif choix == "2":
        afficher_contacts()
    elif choix == "3":
        rechercher_contact()
    elif choix == "5":
        print("Au revoir!")
        break`}</code></pre>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg transition-all ${
                  activeSection === section.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{section.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        {activeSection === 'presentation' && renderPresentation()}
        {activeSection === 'cours' && renderCours()}
        {activeSection === 'exercices' && renderExercises()}
        {activeSection === 'tp' && renderTP()}
        {activeSection === 'projet' && renderProjet()}
      </div>
    </div>
  );
};

export default L1Module1Complete;