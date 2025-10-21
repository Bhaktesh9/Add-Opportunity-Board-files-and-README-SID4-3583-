/*
    Opportunity Board app.js (student-style comments)
    - Uses a simple array of objects for opportunities and saves to localStorage
    - Storage key includes SID4 so each student has separate storage
*/

const SID4 = '3583';
const STORAGE_KEY = `opportunities_${SID4}`;

const elements = {
    availableList: document.getElementById('availableList'),
    savedList: document.getElementById('savedList'),
    addBtn: document.getElementById('addBtn'),
    titleInput: document.getElementById('titleInput'),
    categorySelect: document.getElementById('categorySelect'),
    clearBtn: document.getElementById('clearBtn'),
    addMessage: document.getElementById('addMessage'),
    count: document.getElementById('count'),
    filterForm: document.getElementById('filterForm')
};

let opportunities = [];
let currentFilter = 'all';

function uid() {
    return 'id_' + Math.random().toString(36).slice(2, 9);
}

function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(opportunities));
}

function loadFromStorage() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    try {
        return JSON.parse(raw);
    } catch (e) { return [] }
}

function render() {
    elements.availableList.innerHTML = '';
    elements.savedList.innerHTML = '';

    const visible = opportunities.filter(o => {
        if (currentFilter === 'all') return true;
        return o.category === currentFilter;
    });

    visible.forEach(o => {
        const card = document.createElement('article');
        card.className = 'card';
        card.dataset.id = o.id;

    const meta = document.createElement('div');
    meta.className = 'meta';
    const title = document.createElement('h3');
    title.textContent = o.title;
    const cat = document.createElement('p');
    cat.textContent = o.category;
    meta.appendChild(title);
    meta.appendChild(cat);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = o.saved ? 'Remove' : 'Save';
        btn.dataset.action = o.saved ? 'remove' : 'save';

        card.appendChild(meta);
        card.appendChild(btn);

        if (o.saved) {
            elements.savedList.appendChild(card);
        } else {
            elements.availableList.appendChild(card);
        }
    });

    // update count in header (total saved)
    const savedCount = opportunities.filter(o => o.saved).length;
    elements.count.textContent = `(${savedCount})`;
}

// validate title - reject empty or whitespace-only
function validateTitle(text) {
    return text && text.trim().length > 0;
}

// Add new opportunity
elements.addBtn.addEventListener('click', () => {
    const txt = elements.titleInput.value;
    if (!validateTitle(txt)) {
        elements.addMessage.textContent = 'Please enter a non-empty title.';
        return;
    }
    elements.addMessage.textContent = '';

    const newOpp = {
        id: uid(),
        title: txt.trim(),
        category: elements.categorySelect ? elements.categorySelect.value : 'Internship',
        saved: false,
        // no image fields — images removed per spec
    };
    opportunities.push(newOpp);
    saveToStorage();
    render();
    elements.titleInput.value = '';
    elements.titleInput.focus();
});

// Event delegation for save/remove buttons
/*
    Event delegation keeps memory usage stable because we attach one
    listener to the container instead of many listeners on each card.
    We identify the clicked control by checking event.target and using
    dataset attributes (data-action and data-id) to find the item.
*/
document.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const card = btn.closest('.card');
    if (!card) return;
    const id = card.dataset.id;
    const action = btn.dataset.action;
    if (!id || !action) return;

    const idx = opportunities.findIndex(x => x.id === id);
    if (idx === -1) return;

    if (action === 'save') {
        opportunities[idx].saved = true;
    } else if (action === 'remove') {
        opportunities[idx].saved = false;
    }
    saveToStorage();
    render();
});

// Filters - use change event on the form (radio buttons)
elements.filterForm.addEventListener('change', (e) => {
    const f = elements.filterForm.querySelector('input[name="category"]:checked');
    currentFilter = f ? f.value : 'all';
    render();
});

// initialize
opportunities = loadFromStorage();
// ensure structure if missing
if (!Array.isArray(opportunities)) opportunities = [];
render();

// Clear stored opportunities and UI
if(elements.clearBtn){
    elements.clearBtn.addEventListener('click', ()=>{
        if(confirm('Clear all stored opportunities?')){
            localStorage.removeItem(STORAGE_KEY);
            opportunities = [];
            render();
            elements.titleInput.focus();
        }
    })
}
