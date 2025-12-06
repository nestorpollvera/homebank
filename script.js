class HomeBankingApp {
    constructor() {
        this.state = {
            currentUser: null,
            isLoggedIn: false,
            currentSection: 'login',
            accounts: [],
            movements: [],
            contacts: [],
            services: []
        };
        
        this.sections = {
            login: document.getElementById('loginSection'),
            dashboard: document.getElementById('dashboardSection'),
            accounts: document.getElementById('accountsSection'),
            transfer: document.getElementById('transferSection'),
            payments: document.getElementById('paymentsSection'),
            movements: document.getElementById('movementsSection'),
            profile: document.getElementById('profileSection')
        };
        
        this.init();
    }
    
    async init() {
        // Cargar datos desde archivos JSON
        await this.loadDataFromJSON();
        this.setupNavigation();
        this.showSection('login');
        this.renderLoginForm();
    }
    
    // MÉTODO PRINCIPAL QUE CARGA DATOS DESDE JSON
    async loadDataFromJSON() {
        try {
            // Cargar cuentas desde JSON
            const accountsResponse = await fetch('data/accounts.json');
            this.state.accounts = await accountsResponse.json();
            
            // Cargar movimientos desde JSON
            const movementsResponse = await fetch('data/movements.json');
            this.state.movements = await movementsResponse.json();
            
            // Cargar contactos desde JSON
            const contactsResponse = await fetch('data/contacts.json');
            this.state.contacts = await contactsResponse.json();
            
            // Cargar servicios desde JSON
            const servicesResponse = await fetch('data/services.json');
            this.state.services = await servicesResponse.json();
            
            console.log('✅ Datos cargados correctamente desde archivos JSON');
            
        } catch (error) {
            console.error('❌ Error cargando datos JSON:', error);
            
            // Fallback: datos por defecto en caso de error
            this.loadDefaultData();
            this.showError('No se pudieron cargar los datos remotos. Usando datos locales.');
        }
    }
    
    // Datos por defecto en caso de que falle la carga de JSON
    loadDefaultData() {
        this.state.accounts = [
            {
                "id": 1,
                "type": "Cuenta Corriente",
                "number": "ES12 3456 7890 1234 5678",
                "balance": 5250.75,
                "currency": "EUR"
            }
        ];
        
        this.state.movements = [
            {
                "id": 1,
                "accountId": 1,
                "type": "transfer",
                "concept": "Transferencia de emergencia",
                "amount": 100.00,
                "date": "2023-10-20",
                "time": "10:00",
                "destination": "Usuario Demo"
            }
        ];
        
        this.state.contacts = [
            {
                "id": 1,
                "name": "Contacto de Emergencia",
                "account": "ES00 0000 0000 0000 0000",
                "bank": "Banco Demo"
            }
        ];
        
        this.state.services = [
            {
                "id": 1,
                "name": "Servicio Básico",
                "company": "Compañía Demo",
                "reference": "000000001"
            }
        ];
    }
    
    // MÉTODO PARA GUARDAR DATOS EN JSON (simulado)
    async saveDataToJSON(dataType, data) {
        // En un entorno real, aquí enviaríamos los datos a un servidor
        // Para este proyecto, simulamos el guardado
        console.log(`💾 Guardando ${dataType} (simulado)...`);
        
        // Aquí normalmente haríamos:
        // const response = await fetch('api/endpoint', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(data)
        // });
        
        // Para este proyecto, solo actualizamos el estado local
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log(`✅ ${dataType} guardado exitosamente (simulación)`);
                resolve(true);
            }, 500);
        });
    }
    
    setupNavigation() {
        const nav = document.getElementById('mainNav');
        const userInfo = document.getElementById('userInfo');
        
        nav.innerHTML = '';
        userInfo.innerHTML = '';
        
        if (this.state.isLoggedIn) {
            const navItems = [
                { id: 'dashboard', text: 'Inicio', icon: 'fas fa-home' },
                { id: 'accounts', text: 'Cuentas', icon: 'fas fa-wallet' },
                { id: 'transfer', text: 'Transferencias', icon: 'fas fa-exchange-alt' },
                { id: 'payments', text: 'Pagos', icon: 'fas fa-receipt' },
                { id: 'movements', text: 'Movimientos', icon: 'fas fa-list' },
                { id: 'profile', text: 'Perfil', icon: 'fas fa-user' }
            ];
            
            navItems.forEach(item => {
                const button = document.createElement('button');
                button.className = `nav-button ${this.state.currentSection === item.id ? 'active' : ''}`;
                button.innerHTML = `<i class="${item.icon}"></i> ${item.text}`;
                button.addEventListener('click', () => this.showSection(item.id));
                nav.appendChild(button);
            });
            
            userInfo.innerHTML = `
                <i class="fas fa-user-circle"></i>
                <span>${this.state.currentUser.name}</span>
                <button id="logoutButton" class="secondary-button" style="margin-left: 10px;">
                    <i class="fas fa-sign-out-alt"></i> Salir
                </button>
            `;
            
            document.getElementById('logoutButton').addEventListener('click', () => this.logout());
        }
    }
    
    showSection(sectionId) {
        Object.values(this.sections).forEach(section => {
            section.classList.remove('active');
        });
        
        if (this.sections[sectionId]) {
            this.sections[sectionId].classList.add('active');
            this.state.currentSection = sectionId;
            this.setupNavigation();
            this.renderSectionContent(sectionId);
        }
    }
    
    renderSectionContent(sectionId) {
        switch(sectionId) {
            case 'login':
                this.renderLoginForm();
                break;
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'accounts':
                this.renderAccounts();
                break;
            case 'transfer':
                this.renderTransferForm();
                break;
            case 'payments':
                this.renderPaymentsForm();
                break;
            case 'movements':
                this.renderMovements();
                break;
            case 'profile':
                this.renderProfile();
                break;
        }
    }
    
    renderLoginForm() {
        const section = this.sections.login;
        section.innerHTML = `
            <div class="login-container">
                <h2>Iniciar Sesión en Banco Digital</h2>
                <p style="margin-bottom: 20px; color: #3498db;">
                    <i class="fas fa-database"></i> Datos cargados desde archivos JSON
                </p>
                <form id="loginForm">
                    <div class="form-group">
                        <label for="username">Usuario</label>
                        <input type="text" id="username" placeholder="Ingresa tu usuario" value="demo" required>
                    </div>
                    <div class="form-group">
                        <label for="password">Contraseña</label>
                        <input type="password" id="password" placeholder="Ingresa tu contraseña" value="123456" required>
                    </div>
                    <div class="form-group">
                        <label for="account">Selecciona un perfil de demostración</label>
                        <select id="account" required>
                            <option value="">-- Selecciona --</option>
                            <option value="user1">María González (3 cuentas)</option>
                            <option value="user2">Carlos Ruiz (2 cuentas)</option>
                            <option value="user3">Ana López (1 cuenta)</option>
                        </select>
                    </div>
                    <button type="submit" class="primary-button">
                        <i class="fas fa-sign-in-alt"></i> Ingresar
                    </button>
                </form>
                <div style="margin-top: 20px; padding: 15px; background: #f8f9fa; border-radius: 5px;">
                    <p style="margin: 0; color: #7f8c8d; font-size: 0.9rem;">
                        <strong>📊 Datos cargados:</strong><br>
                        • ${this.state.accounts.length} cuentas bancarias<br>
                        • ${this.state.movements.length} movimientos<br>
                        • ${this.state.contacts.length} contactos<br>
                        • ${this.state.services.length} servicios
                    </p>
                </div>
            </div>
        `;
        
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });
    }
    
    handleLogin() {
        const username = document.getElementById('username').value;
        const accountType = document.getElementById('account').value;
        
        if (!username || !accountType) {
            this.showError('Por favor, completa todos los campos');
            return;
        }
        
        // Datos de usuario desde un objeto JSON simulado
        const usersJSON = {
            "users": [
                {
                    "id": 1,
                    "username": "user1",
                    "name": "María González",
                    "email": "maria@email.com",
                    "phone": "+34 600 111 222",
                    "accounts": [1, 2, 3]
                },
                {
                    "id": 2,
                    "username": "user2",
                    "name": "Carlos Ruiz",
                    "email": "carlos@email.com",
                    "phone": "+34 600 333 444",
                    "accounts": [1, 2]
                },
                {
                    "id": 3,
                    "username": "user3",
                    "name": "Ana López",
                    "email": "ana@email.com",
                    "phone": "+34 600 555 666",
                    "accounts": [1]
                }
            ]
        };
        
        const user = usersJSON.users.find(u => u.username === accountType) || usersJSON.users[0];
        this.state.currentUser = user;
        this.state.isLoggedIn = true;
        
        // Filtrar cuentas según el usuario
        if (user.accounts) {
            this.state.accounts = this.state.accounts.filter(account => 
                user.accounts.includes(account.id)
            );
        }
        
        this.showSuccess(`¡Bienvenido/a, ${this.state.currentUser.name}!<br>Datos cargados desde JSON.`);
        this.showSection('dashboard');
    }
    
    logout() {
        Swal.fire({
            title: '¿Cerrar sesión?',
            text: 'Serás redirigido al inicio de sesión',
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, cerrar sesión',
            cancelButtonText: 'Cancelar'
        }).then((result) => {
            if (result.isConfirmed) {
                // Recargar datos originales del JSON
                this.loadDataFromJSON();
                this.state.currentUser = null;
                this.state.isLoggedIn = false;
                this.showSection('login');
                this.showSuccess('Sesión cerrada correctamente');
            }
        });
    }
    
    renderDashboard() {
        const mainAccount = this.state.accounts[0];
        
        const section = this.sections.dashboard;
        section.innerHTML = `
            <div class="dashboard">
                <div class="card">
                    <h3>Saldo Principal</h3>
                    <p style="color: #7f8c8d; font-size: 0.9rem; margin-bottom: 10px;">
                        <i class="fas fa-database"></i> Datos en tiempo real desde JSON
                    </p>
                    <div class="balance-amount">${this.formatCurrency(mainAccount.balance, mainAccount.currency)}</div>
                    <div class="account-number">${mainAccount.number}</div>
                    <div class="quick-actions">
                        <button class="action-button transfer" id="quickTransfer">
                            <i class="fas fa-exchange-alt"></i> Nueva Transferencia
                        </button>
                        <button class="action-button payment" id="quickPayment">
                            <i class="fas fa-receipt"></i> Pagar Servicio
                        </button>
                        <button class="action-button" id="viewAccounts">
                            <i class="fas fa-wallet"></i> Ver Todas las Cuentas
                        </button>
                    </div>
                </div>
                
                <div class="card">
                    <h3>Resumen de Cuentas</h3>
                    <div id="accountsSummary"></div>
                </div>
                
                <div class="card recent-movements">
                    <h3>Movimientos Recientes</h3>
                    <div id="recentMovementsList"></div>
                </div>
            </div>
        `;
        
        this.renderAccountsSummary();
        this.renderRecentMovements();
        
        document.getElementById('quickTransfer').addEventListener('click', () => this.showSection('transfer'));
        document.getElementById('quickPayment').addEventListener('click', () => this.showSection('payments'));
        document.getElementById('viewAccounts').addEventListener('click', () => this.showSection('accounts'));
    }
    
    renderAccountsSummary() {
        const container = document.getElementById('accountsSummary');
        container.innerHTML = '';
        
        this.state.accounts.forEach(account => {
            const accountElement = document.createElement('div');
            accountElement.className = 'movement';
            accountElement.innerHTML = `
                <div class="movement-details">
                    <div class="movement-concept">${account.type}</div>
                    <div class="movement-date">${account.number}</div>
                </div>
                <div class="movement-amount ${account.balance >= 0 ? 'positive' : 'negative'}">
                    ${this.formatCurrency(account.balance, account.currency)}
                </div>
            `;
            container.appendChild(accountElement);
        });
    }
    
    renderRecentMovements() {
        const container = document.getElementById('recentMovementsList');
        container.innerHTML = '';
        
        const recentMovements = this.state.movements.slice(0, 5);
        
        recentMovements.forEach(movement => {
            const movementElement = document.createElement('div');
            movementElement.className = 'movement';
            movementElement.innerHTML = `
                <div class="movement-details">
                    <div class="movement-concept">${movement.concept}</div>
                    <div class="movement-date">${movement.date} ${movement.time}</div>
                </div>
                <div class="movement-amount ${movement.amount >= 0 ? 'positive' : 'negative'}">
                    ${movement.amount >= 0 ? '+' : ''}${this.formatCurrency(movement.amount, 'EUR')}
                </div>
            `;
            container.appendChild(movementElement);
        });
    }
    
    renderAccounts() {
        const section = this.sections.accounts;
        section.innerHTML = `
            <h2 style="margin-bottom: 20px; color: #2c3e50; font-family: 'Poppins', sans-serif;">
                Mis Cuentas <small style="font-size: 0.8rem; color: #7f8c8d;">(desde accounts.json)</small>
            </h2>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Tipo de Cuenta</th>
                            <th>Número de Cuenta</th>
                            <th>Saldo Disponible</th>
                            <th>Divisa</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody id="accountsTableBody"></tbody>
                </table>
            </div>
        `;
        
        const tableBody = document.getElementById('accountsTableBody');
        tableBody.innerHTML = '';
        
        this.state.accounts.forEach(account => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${account.type}</td>
                <td>${account.number}</td>
                <td class="${account.balance >= 0 ? 'positive' : 'negative'}" style="font-weight: 600;">
                    ${this.formatCurrency(account.balance, account.currency)}
                </td>
                <td>${account.currency}</td>
                <td>
                    <button class="secondary-button view-movements" data-account-id="${account.id}">
                        <i class="fas fa-list"></i> Movimientos
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        });
        
        document.querySelectorAll('.view-movements').forEach(button => {
            button.addEventListener('click', (e) => {
                const accountId = parseInt(e.target.closest('button').dataset.accountId);
                this.filterMovementsByAccount(accountId);
                this.showSection('movements');
            });
        });
    }
    
    filterMovementsByAccount(accountId) {
        const filteredMovements = this.state.movements.filter(m => m.accountId === accountId);
        this.renderMovements(filteredMovements);
    }
    
    renderTransferForm() {
        const mainAccount = this.state.accounts[0];
        
        const section = this.sections.transfer;
        section.innerHTML = `
            <div class="form-container">
                <h2>Nueva Transferencia</h2>
                <p style="text-align: center; color: #7f8c8d; margin-bottom: 20px;">
                    <i class="fas fa-users"></i> ${this.state.contacts.length} contactos disponibles desde JSON
                </p>
                <form id="transferForm">
                    <div class="form-group">
                        <label for="fromAccount">Cuenta de Origen</label>
                        <select id="fromAccount" required>
                            ${this.state.accounts.map(account => 
                                `<option value="${account.id}" ${account.id === mainAccount.id ? 'selected' : ''}>
                                    ${account.type} - ${account.number} (${this.formatCurrency(account.balance, account.currency)})
                                </option>`
                            ).join('')}
                        </select>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="toAccountType">Tipo de Destino</label>
                            <select id="toAccountType" required>
                                <option value="contact">Contacto Guardado (JSON)</option>
                                <option value="new">Nueva Cuenta</option>
                            </select>
                        </div>
                        <div class="form-group" id="contactSelection">
                            <label for="toContact">Seleccionar Contacto</label>
                            <select id="toContact" required>
                                <option value="">-- Selecciona un contacto --</option>
                                ${this.state.contacts.map(contact => 
                                    `<option value="${contact.id}">${contact.name} - ${contact.account} (${contact.bank})</option>`
                                ).join('')}
                            </select>
                        </div>
                        <div class="form-group" id="newAccountFields" style="display: none;">
                            <label for="toAccountNumber">Número de Cuenta</label>
                            <input type="text" id="toAccountNumber" placeholder="ESXX XXXX XXXX XXXX XXXX">
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="toAccountName">Nombre del Beneficiario</label>
                        <input type="text" id="toAccountName" placeholder="Nombre del titular de la cuenta" required>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="amount">Importe</label>
                            <input type="number" id="amount" min="1" step="0.01" placeholder="0.00" required>
                        </div>
                        <div class="form-group">
                            <label for="currency">Divisa</label>
                            <select id="currency" required>
                                <option value="EUR">EUR - Euro</option>
                                <option value="USD">USD - Dólar</option>
                                <option value="GBP">GBP - Libra</option>
                            </select>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="concept">Concepto</label>
                        <input type="text" id="concept" placeholder="Ej: Pago de servicios" required>
                    </div>
                    
                    <button type="submit" class="primary-button">
                        <i class="fas fa-paper-plane"></i> Realizar Transferencia
                    </button>
                </form>
            </div>
        `;
        
        document.getElementById('toAccountType').addEventListener('change', (e) => {
            const type = e.target.value;
            if (type === 'contact') {
                document.getElementById('contactSelection').style.display = 'block';
                document.getElementById('newAccountFields').style.display = 'none';
            } else {
                document.getElementById('contactSelection').style.display = 'none';
                document.getElementById('newAccountFields').style.display = 'block';
            }
        });
        
        document.getElementById('toContact').addEventListener('change', (e) => {
            const contactId = parseInt(e.target.value);
            if (contactId) {
                const contact = this.state.contacts.find(c => c.id === contactId);
                if (contact) {
                    document.getElementById('toAccountName').value = contact.name;
                }
            }
        });
        
        document.getElementById('transferForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleTransfer();
        });
    }
    
    async handleTransfer() {
        const fromAccountId = parseInt(document.getElementById('fromAccount').value);
        const toAccountName = document.getElementById('toAccountName').value;
        const amount = parseFloat(document.getElementById('amount').value);
        const concept = document.getElementById('concept').value;
        const currency = document.getElementById('currency').value;
        
        if (!fromAccountId || !toAccountName || !amount || amount <= 0 || !concept) {
            this.showError('Por favor, completa todos los campos correctamente');
            return;
        }
        
        const fromAccount = this.state.accounts.find(a => a.id === fromAccountId);
        
        if (amount > fromAccount.balance) {
            this.showError('Saldo insuficiente para realizar la transferencia');
            return;
        }
        
        Swal.fire({
            title: '¿Confirmar transferencia?',
            html: `
                <div style="text-align: left;">
                    <p><strong>De:</strong> ${fromAccount.type} (${fromAccount.number})</p>
                    <p><strong>A:</strong> ${toAccountName}</p>
                    <p><strong>Importe:</strong> ${this.formatCurrency(amount, currency)}</p>
                    <p><strong>Concepto:</strong> ${concept}</p>
                </div>
            `,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, transferir',
            cancelButtonText: 'Cancelar'
        }).then(async (result) => {
            if (result.isConfirmed) {
                fromAccount.balance -= amount;
                
                const newMovement = {
                    id: this.state.movements.length + 1,
                    accountId: fromAccountId,
                    type: 'transfer',
                    concept: `Transferencia a ${toAccountName}: ${concept}`,
                    amount: -amount,
                    date: this.getCurrentDate(),
                    time: this.getCurrentTime(),
                    destination: toAccountName
                };
                
                this.state.movements.unshift(newMovement);
                
                // Simular guardado en JSON
                await this.saveDataToJSON('movements', newMovement);
                
                this.showSuccess(`Transferencia realizada correctamente por ${this.formatCurrency(amount, currency)}`);
                this.showSection('dashboard');
            }
        });
    }
    
    renderPaymentsForm() {
        const section = this.sections.payments;
        section.innerHTML = `
            <div class="form-container">
                <h2>Pago de Servicios</h2>
                <p style="text-align: center; color: #7f8c8d; margin-bottom: 20px;">
                    <i class="fas fa-bolt"></i> ${this.state.services.length} servicios disponibles desde JSON
                </p>
                <form id="paymentForm">
                    <div class="form-group">
                        <label for="service">Servicio a Pagar</label>
                        <select id="service" required>
                            <option value="">-- Selecciona un servicio --</option>
                            ${this.state.services.map(service => 
                                `<option value="${service.id}">${service.name} - ${service.company}</option>`
                            ).join('')}
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="serviceReference">Referencia/Número de Contrato</label>
                        <input type="text" id="serviceReference" placeholder="Ej: 123456789" value="${this.state.services[0]?.reference || ''}" required>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="paymentAccount">Cuenta de Cargo</label>
                            <select id="paymentAccount" required>
                                ${this.state.accounts.map(account => 
                                    `<option value="${account.id}">
                                        ${account.type} - ${this.formatCurrency(account.balance, account.currency)}
                                    </option>`
                                ).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="paymentAmount">Importe a Pagar</label>
                            <input type="number" id="paymentAmount" min="1" step="0.01" placeholder="0.00" value="85.50" required>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="paymentPeriod">Período Facturado</label>
                        <input type="text" id="paymentPeriod" placeholder="Ej: Octubre 2023" value="Noviembre 2023" required>
                    </div>
                    
                    <button type="submit" class="primary-button">
                        <i class="fas fa-check-circle"></i> Realizar Pago
                    </button>
                </form>
            </div>
        `;
        
        // Precargar datos cuando se selecciona un servicio
        document.getElementById('service').addEventListener('change', (e) => {
            const serviceId = parseInt(e.target.value);
            if (serviceId) {
                const service = this.state.services.find(s => s.id === serviceId);
                if (service) {
                    document.getElementById('serviceReference').value = service.reference;
                    document.getElementById('paymentAmount').value = this.getRandomAmount();
                }
            }
        });
        
        document.getElementById('paymentForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handlePayment();
        });
    }
    
    getRandomAmount() {
        const amounts = [45.80, 62.30, 85.50, 120.75, 35.20];
        return amounts[Math.floor(Math.random() * amounts.length)];
    }
    
    async handlePayment() {
        const serviceId = parseInt(document.getElementById('service').value);
        const accountId = parseInt(document.getElementById('paymentAccount').value);
        const amount = parseFloat(document.getElementById('paymentAmount').value);
        const period = document.getElementById('paymentPeriod').value;
        
        if (!serviceId || !accountId || !amount || amount <= 0 || !period) {
            this.showError('Por favor, completa todos los campos correctamente');
            return;
        }
        
        const account = this.state.accounts.find(a => a.id === accountId);
        const service = this.state.services.find(s => s.id === serviceId);
        
        if (amount > account.balance) {
            this.showError('Saldo insuficiente para realizar el pago');
            return;
        }
        
        Swal.fire({
            title: '¿Confirmar pago?',
            html: `
                <div style="text-align: left;">
                    <p><strong>Servicio:</strong> ${service.name} - ${service.company}</p>
                    <p><strong>Período:</strong> ${period}</p>
                    <p><strong>Importe:</strong> ${this.formatCurrency(amount, account.currency)}</p>
                    <p><strong>Cuenta de cargo:</strong> ${account.type}</p>
                </div>
            `,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, pagar',
            cancelButtonText: 'Cancelar'
        }).then(async (result) => {
            if (result.isConfirmed) {
                account.balance -= amount;
                
                const newMovement = {
                    id: this.state.movements.length + 1,
                    accountId: accountId,
                    type: 'payment',
                    concept: `Pago de ${service.name}: ${period}`,
                    amount: -amount,
                    date: this.getCurrentDate(),
                    time: this.getCurrentTime(),
                    destination: service.company
                };
                
                this.state.movements.unshift(newMovement);
                
                // Simular guardado en JSON
                await this.saveDataToJSON('payments', newMovement);
                
                this.showSuccess(`Pago realizado correctamente por ${this.formatCurrency(amount, account.currency)}`);
                this.showSection('dashboard');
            }
        });
    }
    
    renderMovements(filteredMovements = null) {
        const movementsToShow = filteredMovements || this.state.movements;
        
        const section = this.sections.movements;
        section.innerHTML = `
            <h2 style="margin-bottom: 20px; color: #2c3e50; font-family: 'Poppins', sans-serif;">
                ${filteredMovements ? 'Movimientos por Cuenta' : 'Todos los Movimientos'}
                <small style="font-size: 0.8rem; color: #7f8c8d;">(desde movements.json)</small>
            </h2>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Fecha</th>
                            <th>Concepto</th>
                            <th>Destino/Origen</th>
                            <th>Importe</th>
                            <th>Tipo</th>
                        </tr>
                    </thead>
                    <tbody id="movementsTableBody"></tbody>
                </table>
            </div>
            ${filteredMovements ? 
                `<button id="backToAllMovements" class="secondary-button" style="margin-top: 20px;">
                    <i class="fas fa-arrow-left"></i> Ver todos los movimientos
                </button>` : 
                ''
            }
        `;
        
        const tableBody = document.getElementById('movementsTableBody');
        tableBody.innerHTML = '';
        
        movementsToShow.forEach(movement => {
            const account = this.state.accounts.find(a => a.id === movement.accountId);
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${movement.date}<br><small>${movement.time}</small></td>
                <td>${movement.concept}</td>
                <td>${movement.destination}</td>
                <td class="${movement.amount >= 0 ? 'positive' : 'negative'}" style="font-weight: 600;">
                    ${movement.amount >= 0 ? '+' : ''}${this.formatCurrency(movement.amount, account?.currency || 'EUR')}
                </td>
                <td>
                    <span class="movement-type ${movement.type}">
                        ${this.getMovementTypeLabel(movement.type)}
                    </span>
                </td>
            `;
            tableBody.appendChild(row);
        });
        
        if (filteredMovements) {
            document.getElementById('backToAllMovements').addEventListener('click', () => {
                this.renderMovements();
            });
        }
    }
    
    renderProfile() {
        // Datos del usuario en formato JSON
        const userDataJSON = {
            "userProfile": {
                "clientSince": "2023-03-15",
                "status": "active",
                "category": "gold",
                "lastAccess": this.getCurrentDate()
            }
        };
        
        const section = this.sections.profile;
        section.innerHTML = `
            <div class="form-container">
                <h2>Mi Perfil</h2>
                <p style="text-align: center; color: #7f8c8d; margin-bottom: 20px;">
                    <i class="fas fa-user-check"></i> Información cargada desde múltiples fuentes JSON
                </p>
                <div class="profile-info">
                    <div class="profile-item">
                        <label>Nombre completo</label>
                        <span>${this.state.currentUser?.name || 'No disponible'}</span>
                    </div>
                    <div class="profile-item">
                        <label>Correo electrónico</label>
                        <span>${this.state.currentUser?.email || 'No disponible'}</span>
                    </div>
                    <div class="profile-item">
                        <label>Teléfono</label>
                        <span>${this.state.currentUser?.phone || 'No disponible'}</span>
                    </div>
                    <div class="profile-item">
                        <label>Número de cliente</label>
                        <span>${this.state.currentUser?.id ? 'CL-' + this.state.currentUser.id.toString().padStart(8, '0') : 'No disponible'}</span>
                    </div>
                    <div class="profile-item">
                        <label>Fecha de registro</label>
                        <span>${userDataJSON.userProfile.clientSince || 'No disponible'}</span>
                    </div>
                    <div class="profile-item">
                        <label>Estado de cuenta</label>
                        <span style="color: #2ecc71; text-transform: capitalize;">
                            ${userDataJSON.userProfile.status || 'Activa'}
                        </span>
                    </div>
                </div>
                
                <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
                    <h3 style="margin-bottom: 15px; color: #2c3e50;">Resumen de actividad</h3>
                    <div class="profile-info">
                        <div class="profile-item">
                            <label>Total de cuentas</label>
                            <span>${this.state.accounts.length} <small>(desde accounts.json)</small></span>
                        </div>
                        <div class="profile-item">
                            <label>Transferencias registradas</label>
                            <span>${this.state.movements.filter(m => m.type === 'transfer').length} <small>(desde movements.json)</small></span>
                        </div>
                        <div class="profile-item">
                            <label>Pagos realizados</label>
                            <span>${this.state.movements.filter(m => m.type === 'payment').length} <small>(desde movements.json)</small></span>
                        </div>
                        <div class="profile-item">
                            <label>Contactos guardados</label>
                            <span>${this.state.contacts.length} <small>(desde contacts.json)</small></span>
                        </div>
                        <div class="profile-item">
                            <label>Servicios disponibles</label>
                            <span>${this.state.services.length} <small>(desde services.json)</small></span>
                        </div>
                        <div class="profile-item">
                            <label>Categoría</label>
                            <span style="color: #f39c12; text-transform: capitalize;">
                                ${userDataJSON.userProfile.category || 'Estándar'}
                            </span>
                        </div>
                    </div>
                </div>
                
                <div style="margin-top: 30px; padding: 20px; background: #f8f9fa; border-radius: 8px;">
                    <h4 style="margin-bottom: 10px; color: #2c3e50;">
                        <i class="fas fa-code"></i> Información Técnica
                    </h4>
                    <p style="color: #7f8c8d; font-size: 0.9rem;">
                        Esta aplicación utiliza datos cargados desde archivos JSON localizados en la carpeta <code>/data/</code>.
                        Los datos se cargan de forma asíncrona usando <code>fetch()</code> y se procesan como objetos JavaScript.
                    </p>
                </div>
            </div>
        `;
    }
    
    formatCurrency(amount, currency) {
        return new Intl.NumberFormat('es-ES', {
            style: 'currency',
            currency: currency || 'EUR'
        }).format(amount);
    }
    
    getCurrentDate() {
        const now = new Date();
        return now.toISOString().split('T')[0];
    }
    
    getCurrentTime() {
        const now = new Date();
        return now.toTimeString().split(' ')[0].substring(0, 5);
    }
    
    getMovementTypeLabel(type) {
        const labels = {
            'transfer': 'Transferencia',
            'payment': 'Pago',
            'deposit': 'Depósito',
            'withdrawal': 'Retiro',
            'exchange': 'Cambio'
        };
        return labels[type] || type;
    }
    
    showError(message) {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: message,
            confirmButtonColor: '#e74c3c'
        });
    }
    
    showSuccess(message) {
        Swal.fire({
            icon: 'success',
            title: '¡Éxito!',
            html: message,
            confirmButtonColor: '#2ecc71'
        });
    }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new HomeBankingApp();
});