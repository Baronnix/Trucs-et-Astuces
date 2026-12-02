// ============================================
// APPLICATION DE GESTION DE BUDGET FAMILIAL
// ============================================

// État global de l'application
const appState = {
    accounts: [],
    operations: [],
    categories: [],
    recurring: [],
    lastAccountId: null, // Mémoriser le dernier compte utilisé
    settings: {
        currency: '€',
        dateFormat: 'fr',
        theme: 'light',
        historyPeriod: '6',
        forecastDuration: '3'
    }
};

// Catégories par défaut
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

const categoryPalette = [
    '#f48fb1', '#81d4fa', '#b39ddb', '#80cbc4', '#ffcc80', '#a5d6a7',
    '#ffab91', '#90caf9', '#ce93d8', '#fff59d', '#80deea', '#ef9a9a',
    '#c5e1a5', '#bcaaa4', '#9fa8da', '#ffccbc', '#b2dfdb', '#f8bbd0',
    '#b3e5fc', '#d1c4e9', '#ffe082', '#a5d6a7', '#ffabca', '#90caf9', '#e6a8d7'
];

function categoryColor(category, index) {
    return /^#[0-9a-f]{6}$/i.test(category.color || '')
        ? category.color
        : categoryPalette[index % categoryPalette.length];
}

// ============================================
// STOCKAGE LOCAL (IndexedDB ou localStorage)
// ============================================

const StorageManager = {
    DB_NAME: 'BudgetApp',
    DB_VERSION: 1,

    init() {
        this.loadFromStorage();
        this.initializeDefaultCategories();
        this.saveToStorage();
    },

    initializeDefaultCategories() {
        if (appState.categories.length === 0) {
            defaultCategories.expense.forEach(cat => {
                appState.categories.push({
                    id: generateId(),
                    name: cat.name,
                    type: 'expense',
                    icon: cat.icon,
                    color: categoryPalette[appState.categories.length % categoryPalette.length],
                    active: true
                });
            });
            defaultCategories.income.forEach(cat => {
                appState.categories.push({
                    id: generateId(),
                    name: cat.name,
                    type: 'income',
                    icon: cat.icon,
                    color: categoryPalette[appState.categories.length % categoryPalette.length],
                    active: true
                });
            });
        }
    },

    saveToStorage() {
        localStorage.setItem('appState', JSON.stringify(appState));
    },

    loadFromStorage() {
        const saved = localStorage.getItem('appState');
        if (saved) {
            Object.assign(appState, JSON.parse(saved));
        }
    }
};

// ============================================
// UTILITAIRES
// ============================================

function generateId() {
    return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

const dateFormatter = new Intl.DateTimeFormat('fr-FR', { year: 'numeric', month: '2-digit', day: '2-digit' });
const currencyFormatter = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function formatDate(date) {
    if (typeof date === 'string') date = parseDate(date);
    return Number.isNaN(date.getTime()) ? date.toLocaleDateString('fr-FR') : dateFormatter.format(date);
}

function parseDate(dateStr) {
    if (typeof dateStr === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
        return new Date(dateStr + 'T00:00:00');
    }
    return new Date(dateStr);
}

function formatCurrency(amount) {
    return currencyFormatter.format(amount);
}

// ============================================
// GESTION DES COMPTES
// ============================================

const AccountManager = {
    add(account) {
        const newAccount = {
            id: generateId(),
            ...account,
            createdAt: new Date().toISOString(),
            active: account.active !== false
        };
        appState.accounts.push(newAccount);
        StorageManager.saveToStorage();
        return newAccount;
    },

    update(id, updates) {
        const account = appState.accounts.find(a => a.id === id);
        if (account) {
            Object.assign(account, updates);
            StorageManager.saveToStorage();
        }
        return account;
    },

    delete(id) {
        if (!confirm('Êtes-vous sûr de vouloir supprimer ce compte ? Cette action est irréversible.')) {
            return false;
        }
        appState.accounts = appState.accounts.filter(a => a.id !== id);
        StorageManager.saveToStorage();
        return true;
    },

    getBalance(accountId) {
        const account = appState.accounts.find(a => a.id === accountId);
        if (!account) return 0;
        
        let balance = account.balance;
        const ops = appState.operations.filter(o => o.accountId === accountId);
        
        ops.forEach(op => {
            if (op.type === 'income') balance += op.amount;
            if (op.type === 'expense') balance -= op.amount;
            if (op.type === 'transfer') {
                if (op.fromAccountId === accountId) balance -= op.amount;
                if (op.toAccountId === accountId) balance += op.amount;
            }
        });
        
        return balance;
    },

    getTotalBalance() {
        return appState.accounts.reduce((total, acc) => {
            return total + this.getBalance(acc.id);
        }, 0);
    }
};

// ============================================
// GESTION DES OPÉRATIONS
// ============================================

const OperationManager = {
    add(operation) {
        const newOp = {
            id: generateId(),
            ...operation,
            createdAt: new Date().toISOString()
        };
        appState.operations.push(newOp);
        StorageManager.saveToStorage();
        return newOp;
    },

    update(id, updates) {
        const op = appState.operations.find(o => o.id === id);
        if (op) {
            Object.assign(op, updates);
            StorageManager.saveToStorage();
        }
        return op;
    },

    delete(id) {
        appState.operations = appState.operations.filter(o => o.id !== id);
        StorageManager.saveToStorage();
    },

    getByPeriod(startDate, endDate) {
        return appState.operations.filter(op => {
            const opDate = new Date(op.date);
            return opDate >= startDate && opDate <= endDate;
        });
    },

    getMonthlyStats(year, month) {
        const startDate = new Date(year, month, 1);
        const endDate = new Date(year, month + 1, 0);
        const ops = this.getByPeriod(startDate, endDate);

        return {
            income: ops.filter(o => o.type === 'income').reduce((s, o) => s + o.amount, 0),
            expense: ops.filter(o => o.type === 'expense').reduce((s, o) => s + o.amount, 0),
            operations: ops
        };
    }
};

// ============================================
// GESTION DES CATÉGORIES
// ============================================

const CategoryManager = {
    add(category) {
        const newCat = {
            id: generateId(),
            ...category,
            active: true
        };
        appState.categories.push(newCat);
        StorageManager.saveToStorage();
        return newCat;
    },

    update(id, updates) {
        const cat = appState.categories.find(c => c.id === id);
        if (cat) {
            Object.assign(cat, updates);
            StorageManager.saveToStorage();
        }
        return cat;
    },

    delete(id) {
        appState.categories = appState.categories.filter(c => c.id !== id);
        StorageManager.saveToStorage();
    },

    getByType(type) {
        return appState.categories.filter(c => c.type === type && c.active);
    }
};

// ============================================
// GESTION DE L'INTERFACE
// ============================================

const UIManager = {
    editingAccountId: null,
    analyticsSelectedCategories: new Set(),
    analyticsPieSlices: [],
    analyticsPieRingSlices: [],

    init() {
        this.setupEventListeners();
        this.loadTheme();
        this.renderAllScreens();
    },

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const screenId = link.dataset.screen;
                this.showScreen(screenId);
            });
        });

        // Boutons
        document.getElementById('add-account-btn')?.addEventListener('click', () => this.showAccountModal());
        document.getElementById('add-operation-btn')?.addEventListener('click', () => this.showOperationModal());
        document.getElementById('add-category-btn')?.addEventListener('click', () => this.showCategoryModal());
        document.getElementById('apply-category-palette-btn')?.addEventListener('click', () => {
            if (!confirm('Appliquer la palette pastel à toutes les catégories ? Leurs couleurs actuelles seront remplacées.')) return;
            appState.categories.forEach((category, index) => {
                category.color = categoryPalette[index % categoryPalette.length];
            });
            StorageManager.saveToStorage();
            this.updateCategoriesDisplay();
        });
        document.getElementById('add-recurring-btn')?.addEventListener('click', () => this.showRecurringModal());

        // Thème
        document.querySelector('.theme-toggle')?.addEventListener('click', () => this.toggleTheme());

        // Menu mobile
        document.querySelector('.menu-toggle')?.addEventListener('click', () => {
            document.querySelector('.sidebar').classList.toggle('active');
        });

        // Onglets des catégories
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tabName = e.target.dataset.tab;
                // Désactiver tous les onglets et contenus
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                // Activer l'onglet et le contenu cliqué
                e.target.classList.add('active');
                document.getElementById(tabName)?.classList.add('active');
            });
        });

        // Filtres des opérations
        document.getElementById('operation-search')?.addEventListener('input', () => this.filterOperations());
        document.getElementById('operation-account-filter')?.addEventListener('change', () => this.filterOperations());
        document.getElementById('operation-category-filter')?.addEventListener('change', () => this.filterOperations());
        document.getElementById('operation-type-filter')?.addEventListener('change', () => this.filterOperations());
        document.getElementById('operation-date-from')?.addEventListener('change', () => this.filterOperations());
        document.getElementById('operation-date-to')?.addEventListener('change', () => this.filterOperations());
        this.resetOperationDateRange();
        
        document.getElementById('operation-clear-filters')?.addEventListener('click', () => {
            document.getElementById('operation-search').value = '';
            document.getElementById('operation-account-filter').value = '';
            document.getElementById('operation-category-filter').value = '';
            document.getElementById('operation-type-filter').value = '';
            this.resetOperationDateRange();
            this.filterOperations();
        });

        // Filtres Analytics
        document.getElementById('analytics-period')?.addEventListener('change', () => this.updateAnalytics());
        document.getElementById('analytics-accounts')?.addEventListener('change', () => this.updateAnalytics());
        
        // Afficher/masquer les champs de période personnalisée
        document.getElementById('analytics-period')?.addEventListener('change', (e) => {
            const customFields = document.getElementById('custom-period-fields');
            if (customFields) {
                customFields.style.display = e.target.value === 'Personnalisée' ? 'flex' : 'none';
            }
        });
        
        document.getElementById('analytics-from')?.addEventListener('change', () => this.updateAnalytics());
        document.getElementById('analytics-to')?.addEventListener('change', () => this.updateAnalytics());
        document.getElementById('analytics-clear-categories')?.addEventListener('click', () => {
            this.analyticsSelectedCategories.clear();
            this.updateAnalytics();
        });
        document.getElementById('expenses-by-category-chart')?.addEventListener('click', event => {
            const canvas = event.currentTarget;
            const bounds = canvas.getBoundingClientRect();
            const x = (event.clientX - bounds.left) * canvas.width / bounds.width - canvas.width / 2;
            const y = (event.clientY - bounds.top) * canvas.height / bounds.height - canvas.height / 2;
            const radius = Math.hypot(x, y);
            const outerRadius = Math.min(canvas.width, canvas.height) / 2 - 2;
            if (radius > outerRadius || (radius > outerRadius - 38 && radius < outerRadius - 30)) return;
            const angle = (Math.atan2(y, x) + Math.PI / 2 + 2 * Math.PI) % (2 * Math.PI);
            const slices = radius >= outerRadius - 30 ? this.analyticsPieRingSlices : this.analyticsPieSlices;
            const slice = slices.find(item => angle >= item.start && angle < item.end);
            if (slice) this.toggleAnalyticsCategory(slice.key);
        });

        // Filtres Forecast
        document.getElementById('forecast-view')?.addEventListener('change', () => this.updateForecast());
        document.getElementById('forecast-history')?.addEventListener('change', () => this.updateForecast());

        // Modales
        this.setupModals();
    },

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById(screenId)?.classList.add('active');

        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        document.querySelector(`[data-screen="${screenId}"]`)?.classList.add('active');

        if (screenId === 'dashboard') this.updateDashboard();
        if (screenId === 'accounts') this.updateAccountsTable();
        if (screenId === 'operations') {
            this.updateOperationFilters();
            this.updateOperationsTable();
        }
        if (screenId === 'categories') this.updateCategoriesDisplay();
        if (screenId === 'analytics') this.updateAnalytics();
        if (screenId === 'forecast') this.updateForecast();
    },

    setupModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            const closeBtn = modal.querySelector('.close');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => modal.classList.remove('active'));
            }
            modal.addEventListener('click', (e) => {
                if (e.target === modal) modal.classList.remove('active');
            });
        });
    },

    showAccountModal(accountId) {
        const modal = document.getElementById('account-modal');
        const form = document.getElementById('account-form');
        const typeSelect = document.getElementById('account-type');
        const account = accountId ? appState.accounts.find(a => a.id === accountId) : null;
        if (accountId && !account) {
            alert('Ce compte est introuvable. Actualisez la liste des comptes.');
            return;
        }

        this.editingAccountId = accountId || null;
        typeSelect.querySelector('option[data-existing-type]')?.remove();
        form.reset();
        if (account) {
            document.getElementById('account-name').value = account.name;
            if (account.type && !Array.from(typeSelect.options).some(option => option.value === account.type)) {
                const option = document.createElement('option');
                option.value = account.type;
                option.textContent = account.type;
                option.dataset.existingType = 'true';
                typeSelect.appendChild(option);
            }
            typeSelect.value = account.type;
            document.getElementById('account-balance').value = account.balance;
            document.getElementById('account-date').value = (account.date || '').slice(0, 10);
            document.getElementById('account-description').value = account.description || '';
            if (account.color) document.getElementById('account-color').value = account.color;
            document.getElementById('account-active').checked = account.active !== false;
        }
        
        modal.classList.add('active');
    },

    updateDashboard() {
        const today = new Date();
        const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
        const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);
        const stats = OperationManager.getMonthlyStats(today.getFullYear(), today.getMonth());

        document.getElementById('total-balance').textContent = formatCurrency(AccountManager.getTotalBalance());
        document.getElementById('month-income').textContent = formatCurrency(stats.income);
        document.getElementById('month-expenses').textContent = formatCurrency(stats.expense);
        document.getElementById('savings').textContent = formatCurrency(stats.income - stats.expense);

        this.updateAccountsSummaryTable();
    },

    updateAccountsTable() {
        const tbody = document.getElementById('accounts-table');
        tbody.innerHTML = '';

        if (appState.accounts.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" class="text-center">Aucun compte</td></tr>';
            return;
        }

        appState.accounts.forEach(account => {
            const balance = AccountManager.getBalance(account.id);
            const row = `
                <tr>
                    <td>${account.name}</td>
                    <td>${account.type}</td>
                    <td class="text-right">${formatCurrency(balance)}</td>
                    <td>${account.active ? 'Actif' : 'Archivé'}</td>
                    <td>
                        <button class="btn" onclick="UIManager.showAccountModal('${account.id}')">✏️</button>
                        <button class="btn" onclick="if(AccountManager.delete('${account.id}')) UIManager.updateAccountsTable()">🗑️</button>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    },

    updateAccountsSummaryTable() {
        const tbody = document.getElementById('accounts-summary-table');
        tbody.innerHTML = '';

        appState.accounts.forEach(account => {
            const today = new Date();
            const stats = OperationManager.getMonthlyStats(today.getFullYear(), today.getMonth());
            const balance = AccountManager.getBalance(account.id);
            
            const row = `
                <tr>
                    <td>${account.name}</td>
                    <td class="text-right positive">€ ${formatCurrency(stats.income)}</td>
                    <td class="text-right negative">€ ${formatCurrency(stats.expense)}</td>
                    <td class="text-right">${formatCurrency(balance)}</td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    },

    updateOperationsTable() {
        this.filterOperations();
    },

    updateCategoriesDisplay() {
        const expenseList = document.getElementById('expense-categories-list');
        const incomeList = document.getElementById('income-categories-list');
        const expenses = document.createDocumentFragment();
        const incomes = document.createDocumentFragment();

        appState.categories.forEach((cat, index) => {
            if (!cat.active || (cat.type !== 'expense' && cat.type !== 'income')) return;
            const card = document.createElement('div');
            card.className = 'category-card';
            const icon = document.createElement('div');
            icon.className = 'category-icon';
            icon.textContent = cat.icon || '';
            const name = document.createElement('div');
            name.className = 'category-name';
            name.textContent = cat.name;
            const label = document.createElement('label');
            label.className = 'category-color';
            label.appendChild(document.createTextNode('Couleur'));
            const input = document.createElement('input');
            input.type = 'color';
            input.value = categoryColor(cat, index);
            input.setAttribute('aria-label', `Couleur de la catégorie ${cat.name}`);
            card.style.setProperty('--category-color', input.value);
            input.addEventListener('change', () => {
                if (!CategoryManager.update(cat.id, { color: input.value })) {
                    alert('Cette catégorie est introuvable. Aucune couleur n’a été enregistrée.');
                    return;
                }
                card.style.setProperty('--category-color', input.value);
            });
            label.appendChild(input);
            card.append(icon, name, label);
            (cat.type === 'expense' ? expenses : incomes).appendChild(card);
        });
        expenseList.replaceChildren(expenses);
        incomeList.replaceChildren(incomes);
    },

    updateAnalytics() {
        const period = document.getElementById('analytics-period')?.value || 'Mois actuel';
        const today = new Date();
        let startDate, endDate = new Date(today);
        
        switch(period) {
            case 'Mois actuel':
                startDate = new Date(today.getFullYear(), today.getMonth(), 1);
                break;
            case 'Mois précédent':
                startDate = new Date(today.getFullYear(), today.getMonth() - 1, 1);
                endDate = new Date(today.getFullYear(), today.getMonth(), 0);
                break;
            case 'Trimestre':
                startDate = new Date(today.getFullYear(), Math.floor(today.getMonth() / 3) * 3, 1);
                endDate = new Date(today.getFullYear(), Math.floor(today.getMonth() / 3) * 3 + 3, 0);
                break;
            case 'Année actuelle':
                startDate = new Date(today.getFullYear(), 0, 1);
                endDate = new Date(today.getFullYear(), 11, 31);
                break;
            case 'Personnalisée': {
                const from = document.getElementById('analytics-from').value;
                const to = document.getElementById('analytics-to').value;
                startDate = from ? new Date(from + 'T00:00:00') : new Date(0);
                endDate = to ? new Date(to + 'T00:00:00') : new Date(today);
                break;
            }
        }
        endDate.setHours(23, 59, 59, 999);
        
        const selectedAccounts = Array.from(document.getElementById('analytics-accounts')?.selectedOptions || [])
            .map(o => o.value) || appState.accounts.map(a => a.id);
        
        const filtered = appState.operations.filter(op => {
            const opDate = new Date(op.date);
            return opDate >= startDate && opDate <= endDate && selectedAccounts.includes(op.accountId);
        });
        
        const totalIncome = filtered.filter(o => o.type === 'income').reduce((sum, o) => sum + o.amount, 0);
        const totalExpenses = filtered.filter(o => o.type === 'expense').reduce((sum, o) => sum + o.amount, 0);
        const difference = totalIncome - totalExpenses;
        const monthsDiff = Math.max(1, (endDate - startDate) / (1000 * 60 * 60 * 24 * 30));
        const average = totalIncome / monthsDiff;
        
        document.getElementById('analytics-total-income').textContent = formatCurrency(totalIncome);
        document.getElementById('analytics-total-expenses').textContent = formatCurrency(totalExpenses);
        document.getElementById('analytics-difference').textContent = formatCurrency(difference);
        document.getElementById('analytics-average').textContent = formatCurrency(average);
        
        const categoryStats = {};
        const expenses = filtered.filter(o => o.type === 'expense');
        
        expenses.forEach(op => {
            const cat = appState.categories.find(c => c.id === op.categoryId);
            const catName = cat?.name || 'Autre';
            categoryStats[catName] = (categoryStats[catName] || 0) + op.amount;
        });
        
        const tbody = document.getElementById('analytics-categories-table');
        tbody.innerHTML = '';
        
        const sortedCats = Object.entries(categoryStats).sort((a, b) => b[1] - a[1]);
        sortedCats.forEach(([catName, amount]) => {
            const percentage = totalExpenses > 0 ? ((amount / totalExpenses) * 100).toFixed(1) : 0;
            tbody.innerHTML += `
                <tr>
                    <td>${catName}</td>
                    <td class="text-right">€ ${formatCurrency(amount)}</td>
                    <td class="text-right">${percentage}%</td>
                </tr>
            `;
        });
        
        if (sortedCats.length === 0) {
            tbody.innerHTML = '<tr><td colspan="3" class="text-center">-</td></tr>';
        }
        this.updateAnalyticsCharts(filtered, startDate, endDate, period);
    },

    toggleAnalyticsCategory(key) {
        if (this.analyticsSelectedCategories.has(key)) {
            this.analyticsSelectedCategories.delete(key);
        } else {
            this.analyticsSelectedCategories.add(key);
        }
        this.updateAnalytics();
    },

    updateAnalyticsCharts(operations, startDate, endDate, period) {
        const selected = this.analyticsSelectedCategories;
        const status = document.getElementById('analytics-selection-status');
        status.textContent = selected.size ? `${selected.size} catégorie(s) sélectionnée(s)` : 'Toutes les catégories';
        document.getElementById('analytics-clear-categories').disabled = selected.size === 0;

        const categories = new Map();
        const months = new Map();
        const chartOperations = operations.filter(op => op.type === 'income' || op.type === 'expense');
        chartOperations.forEach(op => {
            const index = appState.categories.findIndex(category => category.id === op.categoryId);
            const category = appState.categories[index];
            const key = category ? `category:${category.id}` : `other:${op.type}`;
            if (!categories.has(key)) {
                const colorIndex = index >= 0 ? index : appState.categories.length + (op.type === 'income' ? 1 : 0);
                categories.set(key, {
                    key,
                    name: category?.name || 'Autre',
                    color: categoryColor(category || {}, colorIndex),
                    income: 0,
                    expense: 0,
                    hasIncome: false,
                    hasExpense: false
                });
            }
            const item = categories.get(key);
            item[op.type] += op.amount;
            item[op.type === 'income' ? 'hasIncome' : 'hasExpense'] = true;

            const date = new Date(op.date);
            const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            if (!months.has(monthKey)) months.set(monthKey, { income: new Map(), expense: new Map() });
            const amounts = months.get(monthKey)[op.type];
            amounts.set(key, (amounts.get(key) || 0) + op.amount);
        });

        const items = Array.from(categories.values());
        const visible = item => selected.size === 0 || selected.has(item.key);
        this.drawExpensesChart(items.filter(item => item.hasExpense), visible);
        this.drawMonthlyChart(items, months, chartOperations, visible, startDate, endDate, period);
    },

    renderChartLegend(id, items, describe) {
        const legend = document.getElementById(id);
        legend.replaceChildren();
        items.forEach(item => {
            const entry = document.createElement('li');
            const button = document.createElement('button');
            button.type = 'button';
            button.setAttribute('aria-pressed', String(this.analyticsSelectedCategories.has(item.key)));
            button.setAttribute('data-category-key', item.key);
            button.addEventListener('click', () => this.toggleAnalyticsCategory(item.key));
            const swatch = document.createElement('span');
            swatch.className = 'chart-legend-swatch';
            swatch.style.backgroundColor = item.color;
            swatch.setAttribute('aria-hidden', 'true');
            button.append(swatch, document.createTextNode(describe(item)));
            entry.appendChild(button);
            legend.appendChild(entry);
        });
    },

    drawExpensesChart(categories, visible) {
        const canvas = document.getElementById('expenses-by-category-chart');
        const context = canvas.getContext('2d');
        const empty = document.getElementById('expenses-chart-empty');
        const allPositive = categories.filter(item => item.expense > 0).sort((a, b) => b.expense - a.expense);
        const shown = allPositive.filter(visible);
        const total = shown.reduce((sum, item) => sum + item.expense, 0);
        const ringTotal = allPositive.reduce((sum, item) => sum + item.expense, 0);
        this.renderChartLegend('expenses-chart-legend', categories,
            item => `${item.name} : € ${formatCurrency(item.expense)}`);
        context.clearRect(0, 0, canvas.width, canvas.height);
        this.analyticsPieSlices = [];
        this.analyticsPieRingSlices = [];
        canvas.hidden = ringTotal <= 0;
        empty.hidden = total > 0;
        empty.textContent = this.analyticsSelectedCategories.size
            ? 'Aucune dépense positive pour les catégories sélectionnées.'
            : 'Aucune dépense positive pour la sélection.';
        document.getElementById('expenses-chart-warning').hidden =
            !categories.some(item => visible(item) && item.expense < 0);
        if (ringTotal <= 0) return;

        const outerRadius = Math.min(canvas.width, canvas.height) / 2 - 2;
        let angle = 0;
        allPositive.forEach(item => {
            const nextAngle = angle + (item.expense / ringTotal) * 2 * Math.PI;
            context.beginPath();
            context.arc(canvas.width / 2, canvas.height / 2, outerRadius, angle - Math.PI / 2, nextAngle - Math.PI / 2);
            context.arc(canvas.width / 2, canvas.height / 2, outerRadius - 30, nextAngle - Math.PI / 2, angle - Math.PI / 2, true);
            context.closePath();
            context.fillStyle = item.color;
            context.globalAlpha = visible(item) ? 1 : 0.25;
            context.fill();
            this.analyticsPieRingSlices.push({ key: item.key, start: angle, end: nextAngle });
            angle = nextAngle;
        });
        context.globalAlpha = 1;
        angle = 0;
        shown.forEach(item => {
            const nextAngle = angle + (item.expense / total) * 2 * Math.PI;
            context.beginPath();
            context.moveTo(canvas.width / 2, canvas.height / 2);
            context.arc(canvas.width / 2, canvas.height / 2, outerRadius - 38,
                angle - Math.PI / 2, nextAngle - Math.PI / 2);
            context.closePath();
            context.fillStyle = item.color;
            context.fill();
            this.analyticsPieSlices.push({ key: item.key, start: angle, end: nextAngle });
            angle = nextAngle;
        });
    },

    drawMonthlyChart(categories, monthData, operations, visible, startDate, endDate, period) {
        const svg = document.getElementById('monthly-category-chart');
        const empty = document.getElementById('monthly-chart-empty');
        svg.replaceChildren();
        this.renderChartLegend('monthly-chart-legend', categories, item => {
            const types = [item.hasIncome ? 'revenus' : '', item.hasExpense ? 'dépenses' : ''].filter(Boolean).join(' et ');
            return `${item.name} (${types})`;
        });
        if (operations.length === 0) {
            svg.style.display = 'none';
            empty.hidden = false;
            empty.textContent = 'Aucun revenu ni dépense pour la période et les comptes sélectionnés.';
            return;
        }

        let first = startDate;
        if (period === 'Personnalisée' && !document.getElementById('analytics-from').value) {
            first = new Date(operations.reduce((earliest, op) => Math.min(earliest, new Date(op.date).getTime()), Infinity));
        }
        const monthCount = (endDate.getFullYear() - first.getFullYear()) * 12 + endDate.getMonth() - first.getMonth() + 1;
        if (monthCount > 2400) {
            svg.style.display = 'none';
            empty.hidden = false;
            empty.textContent = 'Sélectionnez une période de 200 ans maximum pour afficher le graphique mensuel.';
            return;
        }
        svg.style.display = '';
        empty.hidden = true;
        const shown = categories.filter(visible);
        const months = [];
        for (let i = 0; i < monthCount; i++) {
            const date = new Date(first.getFullYear(), first.getMonth() + i, 1);
            const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            months.push({ date, key, values: monthData.get(key) || { income: new Map(), expense: new Map() } });
        }

        let maxPositive = 0;
        let maxNegative = 0;
        months.forEach(month => ['income', 'expense'].forEach(type => {
            let positive = 0;
            let negative = 0;
            shown.forEach(item => {
                const amount = month.values[type].get(item.key) || 0;
                if (amount > 0) positive += amount;
                else negative -= amount;
            });
            maxPositive = Math.max(maxPositive, positive);
            maxNegative = Math.max(maxNegative, negative);
        }));

        const height = 220;
        const scale = height / (maxPositive + maxNegative || 1);
        const baseline = 25 + maxPositive * scale;
        const width = Math.max(520, 80 + months.length * 100);
        svg.setAttribute('width', width);
        svg.setAttribute('viewBox', `0 0 ${width} 320`);
        const element = (name, attributes, text) => {
            const node = document.createElementNS('http://www.w3.org/2000/svg', name);
            Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
            if (text !== undefined) node.textContent = text;
            return node;
        };
        svg.appendChild(element('line', { x1: 65, x2: width - 10, y1: baseline, y2: baseline, stroke: 'currentColor' }));
        svg.appendChild(element('text', { x: 60, y: baseline + 4, 'text-anchor': 'end', fill: 'currentColor' }, '0'));
        if (maxPositive) svg.appendChild(element('text', { x: 60, y: 30, 'text-anchor': 'end', fill: 'currentColor' }, formatCurrency(maxPositive)));
        if (maxNegative) svg.appendChild(element('text', { x: 60, y: 249, 'text-anchor': 'end', fill: 'currentColor' }, `−${formatCurrency(maxNegative)}`));

        months.forEach((month, monthIndex) => {
            const x = 80 + monthIndex * 100;
            const label = month.date.toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' });
            svg.appendChild(element('text', { x: x + 37, y: 294, 'text-anchor': 'middle', fill: 'currentColor' }, label));
            ['income', 'expense'].forEach((type, typeIndex) => {
                const barX = x + typeIndex * 40;
                svg.appendChild(element('text', { x: barX + 15, y: 270, 'text-anchor': 'middle', fill: 'currentColor' }, type === 'income' ? 'R' : 'D'));
                let positiveY = baseline;
                let negativeY = baseline;
                let hasSegments = false;
                shown.forEach(item => {
                    const amount = month.values[type].get(item.key) || 0;
                    if (amount === 0) return;
                    hasSegments = true;
                    const segmentHeight = Math.abs(amount) * scale;
                    const y = amount > 0 ? positiveY - segmentHeight : negativeY;
                    if (amount > 0) positiveY = y;
                    else negativeY += segmentHeight;
                    const description = `${label}, ${type === 'income' ? 'revenus' : 'dépenses'}, ${item.name} : ${formatCurrency(amount)} euros`;
                    const rect = element('rect', {
                        x: barX, y, width: 30, height: segmentHeight, fill: item.color,
                        role: 'button', tabindex: '0', 'aria-label': description,
                        'aria-pressed': String(this.analyticsSelectedCategories.has(item.key)),
                        'data-category-key': item.key, 'data-month': month.key, 'data-type': type
                    });
                    rect.appendChild(element('title', {}, description));
                    rect.addEventListener('click', () => this.toggleAnalyticsCategory(item.key));
                    rect.addEventListener('keydown', event => {
                        if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault();
                            this.toggleAnalyticsCategory(item.key);
                        }
                    });
                    svg.appendChild(rect);
                });
                if (!hasSegments) {
                    svg.appendChild(element('line', { x1: barX, x2: barX + 30, y1: baseline, y2: baseline, stroke: 'currentColor' }));
                }
            });
        });
    },

    updateForecast() {
        const view = document.getElementById('forecast-view')?.value || 'Mensuelle';
        const historyMonths = parseInt(document.getElementById('forecast-history')?.value || '3');
        
        const today = new Date();
        const historicalOps = appState.operations.filter(op => {
            const opDate = new Date(op.date);
            const monthsDiff = (today - opDate) / (1000 * 60 * 60 * 24 * 30);
            return monthsDiff <= historyMonths && monthsDiff >= 0;
        });
        
        const categoryAverages = {};
        appState.categories.forEach(cat => {
            const catOps = historicalOps.filter(o => o.categoryId === cat.id && o.type === 'expense');
            const total = catOps.reduce((sum, o) => sum + o.amount, 0);
            const daysInPeriod = historyMonths * 30;
            categoryAverages[cat.id] = {
                name: cat.name,
                daily: total / daysInPeriod,
                weekly: (total / daysInPeriod) * 7,
                monthly: total / historyMonths,
                annual: (total / daysInPeriod) * 365
            };
        });
        
        const forecastMonths = 3;
        const forecastTable = document.getElementById('forecast-table');
        const averagesTable = document.getElementById('averages-table');
        
        forecastTable.innerHTML = '';
        averagesTable.innerHTML = '';
        
        const totalRecurring = appState.recurring.reduce((sum, r) => sum + r.amount, 0);
        const totals = { income: 0, recurring: 0, expenses: 0, outflows: 0, balance: 0 };
        
        for (let i = 0; i < forecastMonths; i++) {
            const forecastDate = new Date(today.getFullYear(), today.getMonth() + i, 1);
            const forecastDateStr = forecastDate.toLocaleDateString('fr-FR', {year: 'numeric', month: 'long'});
            
            const avgIncome = appState.operations
                .filter(o => o.type === 'income')
                .reduce((sum, o) => sum + o.amount, 0) / Math.max(1, historicalOps.length / 10);
            
            const avgExpenses = Object.values(categoryAverages)
                .reduce((sum, cat) => sum + cat.monthly, 0);
            
            const totalOutflows = avgExpenses + totalRecurring;
            const forecastBalance = avgIncome - totalOutflows;
            totals.income += avgIncome;
            totals.recurring += totalRecurring;
            totals.expenses += avgExpenses;
            totals.outflows += totalOutflows;
            totals.balance += forecastBalance;
            
            forecastTable.innerHTML += `
                <tr>
                    <td>${forecastDateStr}</td>
                    <td class="text-right positive">€ ${formatCurrency(avgIncome)}</td>
                    <td class="text-right negative">€ ${formatCurrency(totalRecurring)}</td>
                    <td class="text-right negative">€ ${formatCurrency(avgExpenses)}</td>
                    <td class="text-right negative">€ ${formatCurrency(totalOutflows)}</td>
                    <td class="text-right ${forecastBalance >= 0 ? 'positive' : 'negative'}">€ ${formatCurrency(forecastBalance)}</td>
                </tr>
            `;
        }
        
        if (forecastMonths === 0) {
            forecastTable.innerHTML = '<tr><td colspan="6" class="text-center">-</td></tr>';
        }
        Object.entries(totals).forEach(([key, amount]) => {
            document.getElementById(`forecast-total-${key}`).textContent = `€ ${formatCurrency(amount)}`;
        });
        
        const averageTotals = { weekly: 0, monthly: 0, annual: 0 };
        Object.entries(categoryAverages).forEach(([catId, data]) => {
            if (data.monthly > 0) {
                Object.keys(averageTotals).forEach(key => { averageTotals[key] += data[key]; });
                averagesTable.innerHTML += `
                    <tr>
                        <td>${data.name}</td>
                        <td class="text-right">€ ${formatCurrency(data.weekly)}</td>
                        <td class="text-right">€ ${formatCurrency(data.monthly)}</td>
                        <td class="text-right">€ ${formatCurrency(data.annual)}</td>
                        <td><button class="btn" onclick="alert('Modification bientôt disponible')">✏️</button></td>
                    </tr>
                `;
            }
        });
        Object.entries(averageTotals).forEach(([key, amount]) => {
            document.getElementById(`averages-total-${key}`).textContent = `€ ${formatCurrency(amount)}`;
        });
        
        if (averagesTable.children.length === 0) {
            averagesTable.innerHTML = '<tr><td colspan="5" class="text-center">-</td></tr>';
        }
    },

    updateOperationFilters() {
        const accountSelect = document.getElementById('operation-account-filter');
        const categorySelect = document.getElementById('operation-category-filter');
        
        const currentAccountValue = accountSelect.value;
        const currentCategoryValue = categorySelect.value;
        
        const accountOptions = document.createDocumentFragment();
        const categoryOptions = document.createDocumentFragment();
        accountOptions.appendChild(new Option('Tous les comptes', ''));
        categoryOptions.appendChild(new Option('Toutes les catégories', ''));
        appState.accounts.forEach(acc => {
            accountOptions.appendChild(new Option(acc.name, acc.id));
        });
        appState.categories.forEach(cat => {
            categoryOptions.appendChild(new Option(`${cat.icon || ''} ${cat.name}`, cat.id));
        });
        accountSelect.replaceChildren(accountOptions);
        categorySelect.replaceChildren(categoryOptions);
        accountSelect.value = currentAccountValue;
        categorySelect.value = currentCategoryValue;
    },

    resetOperationDateRange() {
        const today = new Date();
        const start = new Date(today.getFullYear(), today.getMonth() - 3, 1);
        const lastDay = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate();
        start.setDate(Math.min(today.getDate(), lastDay));
        const dateValue = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
        document.getElementById('operation-date-from').value = dateValue(start);
        document.getElementById('operation-date-to').value = dateValue(today);
    },

    filterOperations() {
        const searchText = (document.getElementById('operation-search')?.value || '').toLowerCase();
        const accountId = document.getElementById('operation-account-filter')?.value;
        const categoryId = document.getElementById('operation-category-filter')?.value;
        const typeFilter = document.getElementById('operation-type-filter')?.value;
        const dateFrom = document.getElementById('operation-date-from')?.value;
        const dateTo = document.getElementById('operation-date-to')?.value;
        
        const tbody = document.getElementById('operations-table');
        const accounts = new Map(appState.accounts.map(account => [account.id, account]));
        const categories = new Map(appState.categories.map(category => [category.id, category]));
        const startDate = dateFrom ? new Date(dateFrom + 'T00:00:00') : null;
        const endDate = dateTo ? new Date(dateTo + 'T23:59:59.999') : null;
        const dates = new Map();
        let totalExpenses = 0;
        let totalIncome = 0;

        const filtered = appState.operations.filter(op => {
            const account = accounts.get(op.accountId);
            const label = op.label || '';
            const desc = op.description || '';
            
            const matchesSearch = searchText === '' || 
                label.toLowerCase().includes(searchText) || 
                desc.toLowerCase().includes(searchText) ||
                (account?.name || '').toLowerCase().includes(searchText);
            
            const matchesAccount = accountId === '' || op.accountId === accountId;
            const matchesCategory = categoryId === '' || op.categoryId === categoryId;
            const matchesType = typeFilter === '' || op.type === typeFilter;
            
            const opDate = parseDate(op.date);
            const matchesDateFrom = !startDate || opDate >= startDate;
            const matchesDateTo = !endDate || opDate <= endDate;
            const matches = matchesSearch && matchesAccount && matchesCategory && matchesType && matchesDateFrom && matchesDateTo;
            if (matches && op.type === 'expense') totalExpenses += op.amount;
            if (matches && op.type === 'income') totalIncome += op.amount;
            if (matches) {
                const timestamp = opDate.getTime();
                const created = new Date(op.createdAt).getTime();
                dates.set(op, {
                    timestamp: Number.isNaN(timestamp) ? -Infinity : timestamp,
                    created: Number.isNaN(created) ? -Infinity : created
                });
            }
            return matches;
        });
        filtered.sort((a, b) => {
            const first = dates.get(a);
            const second = dates.get(b);
            if (first.timestamp !== second.timestamp) return second.timestamp - first.timestamp;
            return first.created === second.created ? 0 : second.created - first.created;
        });

        document.getElementById('operations-total-expenses').textContent = `€ ${formatCurrency(totalExpenses)}`;
        document.getElementById('operations-total-income').textContent = `€ ${formatCurrency(totalIncome)}`;
        
        if (filtered.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center">Aucune opération</td></tr>';
            return;
        }

        const rows = document.createDocumentFragment();
        filtered.forEach(op => {
            const account = accounts.get(op.accountId);
            const category = categories.get(op.categoryId);
            const row = document.createElement('tr');
            const values = [
                formatDate(op.date), op.label || '-', account?.name || '-',
                `${category?.icon || ''} ${category?.name || '-'}`,
                op.type === 'expense' ? formatCurrency(op.amount) : '-',
                op.type === 'income' ? formatCurrency(op.amount) : '-'
            ];
            values.forEach((value, index) => {
                const cell = document.createElement('td');
                cell.textContent = value;
                if (index >= 4) cell.className = 'text-right';
                row.appendChild(cell);
            });
            const actions = document.createElement('td');
            const edit = document.createElement('button');
            edit.className = 'btn';
            edit.textContent = '✏️';
            edit.setAttribute('aria-label', 'Modifier l’opération');
            edit.addEventListener('click', () => this.showOperationModal(op.id));
            const remove = document.createElement('button');
            remove.className = 'btn';
            remove.textContent = '🗑️';
            remove.setAttribute('aria-label', 'Supprimer l’opération');
            remove.addEventListener('click', () => {
                OperationManager.delete(op.id);
                this.updateOperationsTable();
            });
            actions.append(edit, remove);
            row.appendChild(actions);
            rows.appendChild(row);
        });
        tbody.replaceChildren(rows);
    },

    renderAllScreens() {
        this.updateDashboard();
        this.populateAnalyticsAccounts();
    },

    populateAnalyticsAccounts(preserveSelection = false) {
        const analyticsAccounts = document.getElementById('analytics-accounts');
        if (analyticsAccounts) {
            const selected = new Set(Array.from(analyticsAccounts.selectedOptions, option => option.value));
            analyticsAccounts.innerHTML = '';
            appState.accounts.forEach(acc => {
                const option = document.createElement('option');
                option.value = acc.id;
                option.textContent = acc.name;
                option.selected = !preserveSelection || selected.has(acc.id);
                analyticsAccounts.appendChild(option);
            });
        }
    },

    showOperationModal() {
        const modal = document.getElementById('operation-modal');
        const form = document.getElementById('operation-form');
        
        // Remplir les sélects
        const accountSelect = document.getElementById('operation-account');
        const categorySelect = document.getElementById('operation-category');
        
        accountSelect.innerHTML = '';
        categorySelect.innerHTML = '';
        
        appState.accounts.forEach(acc => {
            accountSelect.innerHTML += `<option value="${acc.id}">${acc.name}</option>`;
        });
        
        appState.categories.forEach(cat => {
            categorySelect.innerHTML += `<option value="${cat.id}">${cat.icon} ${cat.name}</option>`;
        });
        
        form.reset();
        
        // Présélectionner le dernier compte utilisé s'il existe
        if (appState.lastAccountId && appState.accounts.find(a => a.id === appState.lastAccountId)) {
            accountSelect.value = appState.lastAccountId;
        }
        
        modal.classList.add('active');
    },

    showCategoryModal() {
        const modal = document.getElementById('category-modal');
        const form = document.getElementById('category-form');
        form.reset();
        modal.classList.add('active');
    },

    showRecurringModal() {
        const modal = document.getElementById('recurring-modal');
        const form = document.getElementById('recurring-form');
        
        const accountSelect = document.getElementById('recurring-account');
        accountSelect.innerHTML = '';
        appState.accounts.forEach(acc => {
            accountSelect.innerHTML += `<option value="${acc.id}">${acc.name}</option>`;
        });
        
        form.reset();
        modal.classList.add('active');
    },

    toggleTheme() {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    },

    loadTheme() {
        const theme = localStorage.getItem('theme');
        if (theme === 'dark') {
            document.body.classList.add('dark-mode');
        }
    }
};

// ============================================
// INITIALISATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    StorageManager.init();
    UIManager.init();
    
    // Afficher le tableau de bord par défaut
    UIManager.showScreen('dashboard');
    
    // Gestion des formulaires
    document.getElementById('account-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const account = {
            name: document.getElementById('account-name').value,
            type: document.getElementById('account-type').value,
            balance: parseFloat(document.getElementById('account-balance').value),
            date: document.getElementById('account-date').value,
            description: document.getElementById('account-description').value,
            color: document.getElementById('account-color').value,
            active: document.getElementById('account-active').checked
        };
        if (UIManager.editingAccountId) {
            if (!AccountManager.update(UIManager.editingAccountId, account)) {
                alert('Ce compte est introuvable. Aucune modification n’a été enregistrée.');
                return;
            }
        } else {
            AccountManager.add(account);
        }
        UIManager.populateAnalyticsAccounts(Boolean(UIManager.editingAccountId));
        UIManager.editingAccountId = null;
        document.getElementById('account-modal').classList.remove('active');
        UIManager.updateAccountsTable();
        UIManager.updateDashboard();
    });

    document.getElementById('operation-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const accountId = document.getElementById('operation-account').value;
        const operation = {
            date: document.getElementById('operation-date').value,
            accountId: accountId,
            type: document.getElementById('operation-type').value,
            amount: parseFloat(document.getElementById('operation-amount').value),
            categoryId: document.getElementById('operation-category').value,
            label: document.getElementById('operation-label').value,
            description: document.getElementById('operation-description').value
        };
        OperationManager.add(operation);
        
        // Mémoriser le compte utilisé pour la prochaine opération
        appState.lastAccountId = accountId;
        StorageManager.saveToStorage();
        
        document.getElementById('operation-modal').classList.remove('active');
        UIManager.updateOperationsTable();
        UIManager.updateDashboard();
    });

    document.getElementById('category-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const category = {
            name: document.getElementById('category-name').value,
            type: document.getElementById('category-type').value,
            color: document.getElementById('category-color').value,
            icon: document.getElementById('category-icon').value || '📌'
        };
        CategoryManager.add(category);
        document.getElementById('category-modal').classList.remove('active');
        UIManager.updateCategoriesDisplay();
    });

    // Import/Export de données
    document.getElementById('load-test-data-btn')?.addEventListener('click', async () => {
        try {
            const response = await fetch('data-2years.json');
            if (!response.ok) throw new Error('Fichier non trouvé');
            const data = await response.json();
            
            if (confirm('Êtes-vous sûr ? Cela remplacera toutes les données actuelles.')) {
                localStorage.setItem('appState', JSON.stringify(data));
                Object.assign(appState, data);
                UIManager.populateAnalyticsAccounts();
                alert('✅ Données de test chargées avec succès!\n\n' + 
                      'Statistiques:\n' +
                      '- Comptes: ' + data.accounts.length + '\n' +
                      '- Opérations: ' + data.operations.length + '\n' +
                      '- Catégories: ' + data.categories.length);
                UIManager.showScreen('dashboard');
                UIManager.updateDashboard();
            }
        } catch (e) {
            alert('❌ Erreur: ' + e.message + '\n\nAssurez-vous que data-2years.json est dans le même dossier que index.html');
        }
    });

    document.getElementById('import-btn')?.addEventListener('click', () => {
        document.getElementById('import-file').click();
    });

    document.getElementById('import-file')?.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target.result);
                const preview = `
                    <h4>Aperçu:</h4>
                    <ul>
                        <li>Comptes: ${data.accounts?.length || 0}</li>
                        <li>Opérations: ${data.operations?.length || 0}</li>
                        <li>Catégories: ${data.categories?.length || 0}</li>
                    </ul>
                `;
                document.getElementById('import-preview').innerHTML = preview;

                if (confirm('Importer ces données ? Cela remplacera les données actuelles.')) {
                    localStorage.setItem('appState', JSON.stringify(data));
                    Object.assign(appState, data);
                    alert('✅ Données importées avec succès!');
                    location.reload();
                }
            } catch (err) {
                alert('❌ Erreur: Le fichier JSON n\'est pas valide');
            }
        };
        reader.readAsText(file);
    });

    document.getElementById('export-btn')?.addEventListener('click', () => {
        const dataStr = JSON.stringify(appState, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'budget-data-' + new Date().toISOString().split('T')[0] + '.json';
        link.click();
        URL.revokeObjectURL(url);
    });
});
