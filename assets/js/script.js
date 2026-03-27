// assets/js/script.js

// Handle Billing Form Submission
const billingForm = document.getElementById('billingForm');
const invoiceModal = document.getElementById('invoiceModal');
const closeModal = document.getElementById('closeModal');
const printInvoice = document.getElementById('printInvoice');

if (billingForm) {
    billingForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get values
        const machine = document.getElementById('machine').value;
        const location = document.getElementById('location').value;
        const size = parseFloat(document.getElementById('size').value);
        const unitRate = parseFloat(document.getElementById('unitRate').value);

        if (!machine || !location || isNaN(size) || isNaN(unitRate)) {
            alert('Please fill out all fields correctly.');
            return;
        }

        const totalAmount = (size * unitRate).toFixed(2);
        const dateStr = new Date().toLocaleDateString();

        // Populate Modal Bill
        document.getElementById('invDate').textContent = dateStr;
        document.getElementById('invMachine').textContent = machine;
        document.getElementById('invLocation').textContent = location;
        document.getElementById('invSize').textContent = size;
        document.getElementById('invRate').textContent = unitRate.toFixed(2);
        document.getElementById('invTotal').textContent = totalAmount;

        // Save data to localStorage
        saveRecord({
            date: dateStr,
            machine,
            location,
            size,
            unitRate,
            totalAmount
        });

        // Show Modal
        invoiceModal.style.display = 'flex';
        billingForm.reset();
    });
}

if (closeModal) {
    closeModal.addEventListener('click', () => {
        invoiceModal.style.display = 'none';
    });
}

if (printInvoice) {
    printInvoice.addEventListener('click', () => {
        window.print();
    });
}

// LocalStorage Helper functions
function getRecords() {
    const rawData = localStorage.getItem('gsg_records');
    return rawData ? JSON.parse(rawData) : [];
}

function saveRecord(record) {
    const records = getRecords();
    records.push(record);
    localStorage.setItem('gsg_records', JSON.stringify(records));
}

// Render logic for records.html
function renderTables() {
    const records = getRecords();
    
    const tractorBody = document.getElementById('tractorTable');
    const droneBody = document.getElementById('droneTable');
    const harvesterBody = document.getElementById('harvesterTable');

    if (!tractorBody || !droneBody || !harvesterBody) return;

    // Reset html
    tractorBody.innerHTML = '';
    droneBody.innerHTML = '';
    harvesterBody.innerHTML = '';

    const createRow = (rec) => {
        return `<tr>
                    <td>${rec.date}</td>
                    <td>${rec.location}</td>
                    <td>${rec.size}</td>
                    <td>${Number(rec.unitRate).toLocaleString()}</td>
                    <td>${Number(rec.totalAmount).toLocaleString()}</td>
                </tr>`;
    };

    records.forEach(rec => {
        const rowHTML = createRow(rec);
        if (rec.machine === 'Tractor') {
            tractorBody.innerHTML += rowHTML;
        } else if (rec.machine === 'Drone') {
            droneBody.innerHTML += rowHTML;
        } else if (rec.machine === 'Rice Harvester') {
            harvesterBody.innerHTML += rowHTML;
        }
    });
}
