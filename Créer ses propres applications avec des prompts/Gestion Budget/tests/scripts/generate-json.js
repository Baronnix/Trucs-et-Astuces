#!/usr/bin/env node

// Générateur de données de test du 1er janvier 2024 jusqu'au jour de l'exécution.

const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');

const now = new Date();
const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
const outputDirectory = path.join(__dirname, 'tests', 'data');
const outputPath = path.join(outputDirectory, 'data-tests-generated.json');

// Comptes
const accounts = [
    {
        id: 'acc_001',
        name: 'Compte Courant',
        type: 'Courant',
        balance: 2500,
        date: '2024-01-01',
        description: 'Compte courant principal',
        color: '#3498db',
        active: true,
        createdAt: '2024-01-01T00:00:00.000Z'
    },
    {
        id: 'acc_002',
        name: 'Compte Épargne',
        type: 'Épargne',
        balance: 15000,
        date: '2024-01-01',
        description: 'Compte épargne pour les urgences',
        color: '#27ae60',
        active: true,
        createdAt: '2024-01-01T00:00:00.000Z'
    },
    {
        id: 'acc_003',
        name: 'Livret A',
        type: 'Épargne',
        balance: 8500,
        date: '2024-01-01',
        description: 'Livret A pour épargne long terme',
        color: '#e74c3c',
        active: true,
        createdAt: '2024-01-01T00:00:00.000Z'
    },
    {
        id: 'acc_004',
        name: 'Compte Conjoint',
        type: 'Courant',
        balance: 5000,
        date: '2024-01-01',
        description: 'Compte partagé',
        color: '#f39c12',
        active: true,
        createdAt: '2024-01-01T00:00:00.000Z'
    }
];

// Catégories
const categories = [
    // Dépenses
    { id: 'cat_exp_001', name: 'Logement', type: 'expense', icon: '🏠', color: '#3498db', active: true },
    { id: 'cat_exp_002', name: 'Électricité', type: 'expense', icon: '⚡', color: '#3498db', active: true },
    { id: 'cat_exp_003', name: 'Eau', type: 'expense', icon: '💧', color: '#3498db', active: true },
    { id: 'cat_exp_004', name: 'Gaz', type: 'expense', icon: '🔥', color: '#3498db', active: true },
    { id: 'cat_exp_005', name: 'Internet et téléphone', type: 'expense', icon: '📱', color: '#3498db', active: true },
    { id: 'cat_exp_006', name: 'Assurances', type: 'expense', icon: '🛡️', color: '#3498db', active: true },
    { id: 'cat_exp_007', name: 'Alimentation', type: 'expense', icon: '🍔', color: '#3498db', active: true },
    { id: 'cat_exp_008', name: 'Restaurants', type: 'expense', icon: '🍽️', color: '#3498db', active: true },
    { id: 'cat_exp_009', name: 'Transport', type: 'expense', icon: '🚗', color: '#3498db', active: true },
    { id: 'cat_exp_010', name: 'Carburant', type: 'expense', icon: '⛽', color: '#3498db', active: true },
    { id: 'cat_exp_011', name: 'Santé', type: 'expense', icon: '⚕️', color: '#3498db', active: true },
    { id: 'cat_exp_012', name: 'Loisirs', type: 'expense', icon: '🎮', color: '#3498db', active: true },
    { id: 'cat_exp_013', name: 'Abonnements', type: 'expense', icon: '📺', color: '#3498db', active: true },
    { id: 'cat_exp_014', name: 'Impôts', type: 'expense', icon: '📋', color: '#3498db', active: true },
    { id: 'cat_exp_015', name: 'Animaux', type: 'expense', icon: '🐕', color: '#3498db', active: true },
    { id: 'cat_exp_016', name: 'Shopping', type: 'expense', icon: '🛍️', color: '#3498db', active: true },
    { id: 'cat_exp_017', name: 'Vacances', type: 'expense', icon: '✈️', color: '#3498db', active: true },
    { id: 'cat_exp_018', name: 'Divers', type: 'expense', icon: '📌', color: '#3498db', active: true },
    // Revenus
    { id: 'cat_inc_001', name: 'Salaire', type: 'income', icon: '💼', color: '#27ae60', active: true },
    { id: 'cat_inc_002', name: 'Allocations', type: 'income', icon: '📦', color: '#27ae60', active: true },
    { id: 'cat_inc_003', name: 'Revenus complémentaires', type: 'income', icon: '💰', color: '#27ae60', active: true },
    { id: 'cat_inc_004', name: 'Remboursements', type: 'income', icon: '↩️', color: '#27ae60', active: true },
    { id: 'cat_inc_005', name: 'Revenus locatifs', type: 'income', icon: '🏘️', color: '#27ae60', active: true },
    { id: 'cat_inc_006', name: 'Intérêts', type: 'income', icon: '📈', color: '#27ae60', active: true },
    { id: 'cat_inc_007', name: 'Autres revenus', type: 'income', icon: '➕', color: '#27ae60', active: true }
];

function generateId() {
    return 'id_' + randomUUID();
}

function getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function getRandomAmount(min, max) {
    return Math.round((Math.random() * (max - min) + min) * 100) / 100;
}

function generateOperations() {
    const operations = [];
    
    // Générer les données du 1er janvier 2024 à aujourd'hui
    const startDate = new Date('2024-01-01');
    const endDate = new Date(today);
    
    // Compter les jours
    if (endDate < startDate) {
        throw new Error('La date actuelle est antérieure au 1er janvier 2024.');
    }
    const daysCount = Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
    
    console.log(`Génération de données du 01/01/2024 au ${endDate.toLocaleDateString('fr-FR', { timeZone: 'UTC' })}`);
    console.log(`Nombre de jours: ${daysCount}`);
    
    for (let dayOffset = 0; dayOffset < daysCount; dayOffset += 1) {
        const currentDate = new Date(startDate);
        currentDate.setUTCDate(currentDate.getUTCDate() + dayOffset);
        const dateStr = currentDate.toISOString().split('T')[0];
        
        // Salaire le 1er du mois
        if (currentDate.getUTCDate() === 1) {
            operations.push({
                id: generateId(),
                date: dateStr + 'T00:00:00.000Z',
                accountId: 'acc_001',
                type: 'income',
                amount: 2800,
                categoryId: 'cat_inc_001',
                label: 'Salaire mensuel',
                description: 'Salaire',
                createdAt: dateStr + 'T00:00:00.000Z'
            });
        }
        
        // Allocations le 5 du mois
        if (currentDate.getUTCDate() === 5) {
            operations.push({
                id: generateId(),
                date: dateStr + 'T00:00:00.000Z',
                accountId: 'acc_001',
                type: 'income',
                amount: 150,
                categoryId: 'cat_inc_002',
                label: 'Allocations familiales',
                description: '',
                createdAt: dateStr + 'T00:00:00.000Z'
            });
        }
        
        // Loyer le 10 du mois
        if (currentDate.getUTCDate() === 10) {
            operations.push({
                id: generateId(),
                date: dateStr + 'T00:00:00.000Z',
                accountId: 'acc_001',
                type: 'expense',
                amount: 1200,
                categoryId: 'cat_exp_001',
                label: 'Loyer',
                description: '',
                createdAt: dateStr + 'T00:00:00.000Z'
            });
        }
        
        // Électricité le 15 du mois
        if (currentDate.getUTCDate() === 15) {
            operations.push({
                id: generateId(),
                date: dateStr + 'T00:00:00.000Z',
                accountId: 'acc_001',
                type: 'expense',
                amount: getRandomAmount(80, 120),
                categoryId: 'cat_exp_002',
                label: 'Facture électricité',
                description: '',
                createdAt: dateStr + 'T00:00:00.000Z'
            });
        }
        
        // Internet/Téléphone le 20 du mois
        if (currentDate.getUTCDate() === 20) {
            operations.push({
                id: generateId(),
                date: dateStr + 'T00:00:00.000Z',
                accountId: 'acc_001',
                type: 'expense',
                amount: getRandomAmount(45, 65),
                categoryId: 'cat_exp_005',
                label: 'Internet & Téléphone',
                description: '',
                createdAt: dateStr + 'T00:00:00.000Z'
            });
        }
        
        // Assurances (1 fois par trimestre le 1er du mois)
        const monthNum = currentDate.getUTCMonth();
        if ((monthNum === 0 || monthNum === 3 || monthNum === 6 || monthNum === 9) && currentDate.getUTCDate() === 1) {
            operations.push({
                id: generateId(),
                date: dateStr + 'T00:00:00.000Z',
                accountId: 'acc_001',
                type: 'expense',
                amount: getRandomAmount(180, 230),
                categoryId: 'cat_exp_006',
                label: 'Assurance auto',
                description: '',
                createdAt: dateStr + 'T00:00:00.000Z'
            });
        }
        
        // Abonnements (Netflix, Spotify) le 25 du mois
        if (currentDate.getUTCDate() === 25) {
            operations.push({
                id: generateId(),
                date: dateStr + 'T00:00:00.000Z',
                accountId: 'acc_001',
                type: 'expense',
                amount: 25,
                categoryId: 'cat_exp_013',
                label: 'Abonnements (Netflix, Spotify)',
                description: '',
                createdAt: dateStr + 'T00:00:00.000Z'
            });
        }
        
        // Virement épargne le 28 du mois
        if (currentDate.getUTCDate() === 28) {
            operations.push({
                id: generateId(),
                date: dateStr + 'T00:00:00.000Z',
                accountId: 'acc_001',
                type: 'expense',
                amount: 500,
                categoryId: 'cat_exp_018', // Divers pour le virement
                label: 'Virement vers épargne',
                description: 'Virement automatique',
                createdAt: dateStr + 'T00:00:00.000Z'
            });
            
            // Réception du virement
            operations.push({
                id: generateId(),
                date: dateStr + 'T00:00:00.000Z',
                accountId: 'acc_002',
                type: 'income',
                amount: 500,
                categoryId: 'cat_inc_007', // Autres revenus
                label: 'Virement reçu',
                description: 'Virement du compte courant',
                createdAt: dateStr + 'T00:00:00.000Z'
            });
        }
        
        // Courses aléatoires (2-4 fois par semaine)
        if (Math.random() < 0.4) {
            operations.push({
                id: generateId(),
                date: dateStr + 'T00:00:00.000Z',
                accountId: getRandomItem(['acc_001', 'acc_004']),
                type: 'expense',
                amount: getRandomAmount(40, 100),
                categoryId: 'cat_exp_007',
                label: 'Courses (Carrefour/Leclerc)',
                description: '',
                createdAt: dateStr + 'T00:00:00.000Z'
            });
        }
        
        // Restaurants aléatoires (1 fois par semaine)
        if (Math.random() < 0.15) {
            operations.push({
                id: generateId(),
                date: dateStr + 'T00:00:00.000Z',
                accountId: getRandomItem(['acc_001', 'acc_004']),
                type: 'expense',
                amount: getRandomAmount(25, 75),
                categoryId: 'cat_exp_008',
                label: 'Restaurant',
                description: '',
                createdAt: dateStr + 'T00:00:00.000Z'
            });
        }
        
        // Carburant aléatoire (1-2 fois par semaine)
        if (Math.random() < 0.25) {
            operations.push({
                id: generateId(),
                date: dateStr + 'T00:00:00.000Z',
                accountId: 'acc_001',
                type: 'expense',
                amount: getRandomAmount(40, 100),
                categoryId: 'cat_exp_010',
                label: 'Essence',
                description: '',
                createdAt: dateStr + 'T00:00:00.000Z'
            });
        }
        
        // Loisirs aléatoires (1 fois par semaine)
        if (Math.random() < 0.15) {
            operations.push({
                id: generateId(),
                date: dateStr + 'T00:00:00.000Z',
                accountId: getRandomItem(['acc_001', 'acc_004']),
                type: 'expense',
                amount: getRandomAmount(15, 50),
                categoryId: 'cat_exp_012',
                label: 'Loisirs/Cinéma',
                description: '',
                createdAt: dateStr + 'T00:00:00.000Z'
            });
        }
        
        // Shopping aléatoire (1 fois par mois)
        if (Math.random() < 0.03) {
            operations.push({
                id: generateId(),
                date: dateStr + 'T00:00:00.000Z',
                accountId: getRandomItem(['acc_001', 'acc_004']),
                type: 'expense',
                amount: getRandomAmount(50, 200),
                categoryId: 'cat_exp_016',
                label: 'Shopping',
                description: '',
                createdAt: dateStr + 'T00:00:00.000Z'
            });
        }
        
        // Santé aléatoire (1 fois par trimestre)
        if (Math.random() < 0.01) {
            operations.push({
                id: generateId(),
                date: dateStr + 'T00:00:00.000Z',
                accountId: 'acc_001',
                type: 'expense',
                amount: getRandomAmount(30, 150),
                categoryId: 'cat_exp_011',
                label: 'Pharmacie/Médecin',
                description: '',
                createdAt: dateStr + 'T00:00:00.000Z'
            });
        }
        
        // Intérêts Livret A le dernier jour de chaque trimestre.
        const lastDayOfMonth = new Date(Date.UTC(currentDate.getUTCFullYear(), monthNum + 1, 0)).getUTCDate();
        if ((monthNum === 2 || monthNum === 5 || monthNum === 8 || monthNum === 11) && currentDate.getUTCDate() === lastDayOfMonth) {
            operations.push({
                id: generateId(),
                date: dateStr + 'T00:00:00.000Z',
                accountId: 'acc_003',
                type: 'income',
                amount: getRandomAmount(5, 15),
                categoryId: 'cat_inc_006',
                label: 'Intérêts Livret A',
                description: '',
                createdAt: dateStr + 'T00:00:00.000Z'
            });
        }
    }
    
    return operations.sort((a, b) => new Date(a.date) - new Date(b.date));
}

// Générer les données
console.log('\n🔄 Génération des données...\n');

const operations = generateOperations();

console.log(`✅ ${operations.length} opérations générées\n`);

// Créer l'état de l'application
const appState = {
    accounts,
    operations,
    categories,
    recurring: [],
    lastAccountId: 'acc_001',
    settings: {
        currency: '€',
        dateFormat: 'fr',
        theme: 'light',
        historyPeriod: '6',
        forecastDuration: '3'
    }
};

fs.mkdirSync(outputDirectory, { recursive: true });
try {
    fs.writeFileSync(outputPath, JSON.stringify(appState, null, 2) + '\n', { encoding: 'utf8', flag: 'wx' });
} catch (error) {
    if (error.code === 'EEXIST') {
        throw new Error(`Le fichier existe déjà : ${outputPath}. Déplacez-le avant de relancer le générateur.`);
    }
    throw error;
}
console.log(`Fichier créé : ${outputPath}`);
