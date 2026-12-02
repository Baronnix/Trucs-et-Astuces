/**
 * Générateur de données de test
 * Crée 3-4 comptes avec 2 ans d'historique d'opérations
 */

const TestDataGenerator = {
    // Générateur d'ID unique
    generateId() {
        return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    },

    // Générer des comptes de test
    generateAccounts() {
        return [
            {
                id: 'acc_001',
                name: 'Compte Courant',
                type: 'Courant',
                balance: 2500,
                date: '2024-01-15',
                description: 'Compte principal pour les dépenses quotidiennes',
                color: '#3498db',
                active: true,
                createdAt: new Date('2024-01-15').toISOString()
            },
            {
                id: 'acc_002',
                name: 'Compte Épargne',
                type: 'Épargne',
                balance: 15000,
                date: '2024-01-15',
                description: 'Compte pour épargner et constituer une réserve',
                color: '#27ae60',
                active: true,
                createdAt: new Date('2024-01-15').toISOString()
            },
            {
                id: 'acc_003',
                name: 'Livret A',
                type: 'Livret',
                balance: 8500,
                date: '2024-01-15',
                description: 'Livret A pour l\'épargne à terme',
                color: '#e74c3c',
                active: true,
                createdAt: new Date('2024-01-15').toISOString()
            },
            {
                id: 'acc_004',
                name: 'Compte Conjoint',
                type: 'Courant',
                balance: 5000,
                date: '2024-06-01',
                description: 'Compte partagé avec le/la conjoint(e)',
                color: '#f39c12',
                active: true,
                createdAt: new Date('2024-06-01').toISOString()
            }
        ];
    },

    // Générer des opérations pour 2 ans
    generateOperations() {
        const operations = [];
        const categories = {
            salaire: 'cat_income_001',
            allocations: 'cat_income_002',
            revenus_comp: 'cat_income_003',
            logement: 'cat_expense_001',
            electricite: 'cat_expense_002',
            eau: 'cat_expense_003',
            alimentation: 'cat_expense_004',
            restaurants: 'cat_expense_005',
            transport: 'cat_expense_006',
            carburant: 'cat_expense_007',
            sante: 'cat_expense_008',
            loisirs: 'cat_expense_009',
            abonnements: 'cat_expense_010',
            shopping: 'cat_expense_011',
            assurances: 'cat_expense_012',
            animaux: 'cat_expense_013'
        };

        // 2 ans = 24 mois
        for (let monthOffset = 0; monthOffset < 24; monthOffset++) {
            const baseDate = new Date(2024, 0, 1);
            baseDate.setMonth(baseDate.getMonth() + monthOffset);
            const year = baseDate.getFullYear();
            const month = baseDate.getMonth();

            // Salaire mensuel (début du mois)
            operations.push({
                id: this.generateId(),
                date: new Date(year, month, 1).toISOString(),
                accountId: 'acc_001',
                type: 'income',
                amount: 2800,
                categoryId: categories.salaire,
                label: 'Salaire mensuel',
                description: 'Salaire principal',
                createdAt: new Date(year, month, 1).toISOString()
            });

            // Allocations (si applicable - aléatoire 50%)
            if (Math.random() > 0.5) {
                operations.push({
                    id: this.generateId(),
                    date: new Date(year, month, 5).toISOString(),
                    accountId: 'acc_001',
                    type: 'income',
                    amount: 150,
                    categoryId: categories.allocations,
                    label: 'Allocations familiales',
                    description: 'Allocations mensuelles',
                    createdAt: new Date(year, month, 5).toISOString()
                });
            }

            // Loyer (tous les mois)
            operations.push({
                id: this.generateId(),
                date: new Date(year, month, 3).toISOString(),
                accountId: 'acc_001',
                type: 'expense',
                amount: 1200,
                categoryId: categories.logement,
                label: 'Loyer',
                description: 'Paiement du loyer',
                createdAt: new Date(year, month, 3).toISOString()
            });

            // Électricité/Gaz (tous les 2-3 mois)
            if (monthOffset % 3 === 0) {
                operations.push({
                    id: this.generateId(),
                    date: new Date(year, month, 10).toISOString(),
                    accountId: 'acc_001',
                    type: 'expense',
                    amount: 120 + Math.random() * 80,
                    categoryId: categories.electricite,
                    label: 'Électricité',
                    description: 'Facture électricité',
                    createdAt: new Date(year, month, 10).toISOString()
                });
            }

            // Eau (1 fois par mois)
            operations.push({
                id: this.generateId(),
                date: new Date(year, month, 12).toISOString(),
                accountId: 'acc_001',
                type: 'expense',
                amount: 35 + Math.random() * 20,
                categoryId: categories.eau,
                label: 'Eau',
                description: 'Facture eau',
                createdAt: new Date(year, month, 12).toISOString()
            });

            // Courses alimentaires (2-3 fois par semaine)
            for (let week = 0; week < 4; week++) {
                const dayOfWeek = 7 + (week * 7) + Math.floor(Math.random() * 2);
                operations.push({
                    id: this.generateId(),
                    date: new Date(year, month, dayOfWeek).toISOString(),
                    accountId: 'acc_001',
                    type: 'expense',
                    amount: 60 + Math.random() * 100,
                    categoryId: categories.alimentation,
                    label: 'Courses',
                    description: 'Courses alimentaires',
                    createdAt: new Date(year, month, dayOfWeek).toISOString()
                });
            }

            // Restaurants (1-2 fois par mois)
            const nbRestaurants = Math.floor(Math.random() * 2) + 1;
            for (let i = 0; i < nbRestaurants; i++) {
                operations.push({
                    id: this.generateId(),
                    date: new Date(year, month, 8 + (i * 10) + Math.random() * 7).toISOString(),
                    accountId: 'acc_001',
                    type: 'expense',
                    amount: 25 + Math.random() * 50,
                    categoryId: categories.restaurants,
                    label: 'Restaurant/Café',
                    description: 'Repas au restaurant',
                    createdAt: new Date(year, month, 8 + (i * 10)).toISOString()
                });
            }

            // Carburant (1-2 fois par mois)
            const nbEssence = Math.floor(Math.random() * 2) + 1;
            for (let i = 0; i < nbEssence; i++) {
                operations.push({
                    id: this.generateId(),
                    date: new Date(year, month, 15 + (i * 15) + Math.random() * 5).toISOString(),
                    accountId: 'acc_001',
                    type: 'expense',
                    amount: 40 + Math.random() * 60,
                    categoryId: categories.carburant,
                    label: 'Carburant',
                    description: 'Essence/Diesel',
                    createdAt: new Date(year, month, 15 + (i * 15)).toISOString()
                });
            }

            // Abonnements (mensuels)
            if (monthOffset % 1 === 0) {
                operations.push({
                    id: this.generateId(),
                    date: new Date(year, month, 20).toISOString(),
                    accountId: 'acc_001',
                    type: 'expense',
                    amount: 15,
                    categoryId: categories.abonnements,
                    label: 'Streaming TV',
                    description: 'Abonnement Netflix',
                    createdAt: new Date(year, month, 20).toISOString()
                });

                operations.push({
                    id: this.generateId(),
                    date: new Date(year, month, 21).toISOString(),
                    accountId: 'acc_001',
                    type: 'expense',
                    amount: 9.99,
                    categoryId: categories.abonnements,
                    label: 'Musique',
                    description: 'Abonnement Spotify',
                    createdAt: new Date(year, month, 21).toISOString()
                });
            }

            // Assurances (trimestriellement)
            if (monthOffset % 3 === 0) {
                operations.push({
                    id: this.generateId(),
                    date: new Date(year, month, 25).toISOString(),
                    accountId: 'acc_001',
                    type: 'expense',
                    amount: 180 + Math.random() * 50,
                    categoryId: categories.assurances,
                    label: 'Assurance auto',
                    description: 'Trimestre assurance auto',
                    createdAt: new Date(year, month, 25).toISOString()
                });
            }

            // Shopping (1-2 fois par mois)
            if (Math.random() > 0.4) {
                operations.push({
                    id: this.generateId(),
                    date: new Date(year, month, 15 + Math.random() * 10).toISOString(),
                    accountId: 'acc_001',
                    type: 'expense',
                    amount: 50 + Math.random() * 150,
                    categoryId: categories.shopping,
                    label: 'Vêtements/Shopping',
                    description: 'Achat vêtements',
                    createdAt: new Date(year, month, 15).toISOString()
                });
            }

            // Loisirs/Sorties (occasionnel)
            if (Math.random() > 0.6) {
                operations.push({
                    id: this.generateId(),
                    date: new Date(year, month, 20 + Math.random() * 10).toISOString(),
                    accountId: 'acc_001',
                    type: 'expense',
                    amount: 30 + Math.random() * 100,
                    categoryId: categories.loisirs,
                    label: 'Loisirs/Sorties',
                    description: 'Cinéma, sport, etc.',
                    createdAt: new Date(year, month, 20).toISOString()
                });
            }

            // Virements vers compte épargne (mensuel)
            operations.push({
                id: this.generateId(),
                date: new Date(year, month, 28).toISOString(),
                fromAccountId: 'acc_001',
                toAccountId: 'acc_002',
                type: 'transfer',
                amount: 500,
                label: 'Virement épargne',
                description: 'Virement automatique épargne',
                createdAt: new Date(year, month, 28).toISOString()
            });

            // Intérêts sur Livret A (trimestriellement)
            if (monthOffset % 3 === 0) {
                operations.push({
                    id: this.generateId(),
                    date: new Date(year, month, 30).toISOString(),
                    accountId: 'acc_003',
                    type: 'income',
                    amount: 50 + Math.random() * 20,
                    categoryId: 'cat_income_003',
                    label: 'Intérêts Livret A',
                    description: 'Intérêts crédités',
                    createdAt: new Date(year, month, 30).toISOString()
                });
            }
        }

        return operations;
    },

    // Générer les catégories par défaut
    generateCategories() {
        const defaultCategories = {
            expense: [
                { name: 'Logement', icon: '🏠' },
                { name: 'Électricité', icon: '⚡' },
                { name: 'Eau', icon: '💧' },
                { name: 'Gaz', icon: '🔥' },
                { name: 'Internet et téléphone', icon: '📱' },
                { name: 'Assurances', icon: '🛡️' },
                { name: 'Alimentation', icon: '🍔' },
                { name: 'Restaurants', icon: '🍽️' },
                { name: 'Transport', icon: '🚗' },
                { name: 'Carburant', icon: '⛽' },
                { name: 'Santé', icon: '⚕️' },
                { name: 'Loisirs', icon: '🎮' },
                { name: 'Abonnements', icon: '📺' },
                { name: 'Impôts', icon: '📋' },
                { name: 'Animaux', icon: '🐕' },
                { name: 'Shopping', icon: '🛍️' },
                { name: 'Vacances', icon: '✈️' },
                { name: 'Divers', icon: '📌' }
            ],
            income: [
                { name: 'Salaire', icon: '💼' },
                { name: 'Allocations', icon: '📦' },
                { name: 'Revenus complémentaires', icon: '💰' },
                { name: 'Remboursements', icon: '↩️' },
                { name: 'Revenus locatifs', icon: '🏘️' },
                { name: 'Intérêts', icon: '📈' },
                { name: 'Autres revenus', icon: '➕' }
            ]
        };

        const categories = [];
        let id = 1;

        defaultCategories.expense.forEach(cat => {
            categories.push({
                id: 'cat_expense_' + String(id).padStart(3, '0'),
                name: cat.name,
                type: 'expense',
                icon: cat.icon,
                color: '#3498db',
                active: true
            });
            id++;
        });

        id = 1;
        defaultCategories.income.forEach(cat => {
            categories.push({
                id: 'cat_income_' + String(id).padStart(3, '0'),
                name: cat.name,
                type: 'income',
                icon: cat.icon,
                color: '#27ae60',
                active: true
            });
            id++;
        });

        return categories;
    },

    // Générer l'état complet de l'application
    generateCompleteState() {
        return {
            accounts: this.generateAccounts(),
            operations: this.generateOperations(),
            categories: this.generateCategories(),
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
    },

    // Charger les données de test dans localStorage
    loadTestData() {
        const testData = this.generateCompleteState();
        localStorage.setItem('appState', JSON.stringify(testData));
        console.log('✅ Données de test chargées!');
        console.log('📊 Statistiques:');
        console.log(`   - Comptes: ${testData.accounts.length}`);
        console.log(`   - Opérations: ${testData.operations.length}`);
        console.log(`   - Catégories: ${testData.categories.length}`);
        return testData;
    },

    // Exporter les données au format JSON
    exportAsJSON() {
        const testData = this.generateCompleteState();
        return JSON.stringify(testData, null, 2);
    },

    // Réinitialiser à zéro
    clearData() {
        localStorage.removeItem('appState');
        console.log('✅ Données effacées!');
    }
};

// Alias pour faciliter l'utilisation
const TestData = TestDataGenerator;
