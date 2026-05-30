// API Configuration
const API_BASE_URL = 'http://127.0.0.1:8000/api';
let currentFilter = 'all';

// DOM Elements
const notesList = document.getElementById('notes-list');
const titleInput = document.getElementById('title');
const contentInput = document.getElementById('content');
const favCheckbox = document.getElementById('isFav');
const saveBtn = document.getElementById('save-btn');
const cancelBtn = document.getElementById('cancel-btn');
const formTitle = document.getElementById('form-title');
const noteIdHidden = document.getElementById('note-id');
const editModal = document.getElementById('edit-modal');
const closeModal = document.getElementsByClassName('close')[0];

// Fetch all notes
async function fetchNotes() {
    try {
        const response = await fetch(`${API_BASE_URL}/notes/`);
        const notes = await response.json();
        displayNotes(notes);
    } catch (error) {
        console.error('Error fetching notes:', error);
        notesList.innerHTML = '<div class="empty">❌ Error loading notes. Make sure server is running!</div>';
    }
}

// Display notes
function displayNotes(notes) {
    if (notes.length === 0) {
        notesList.innerHTML = '<div class="empty">📭 No notes found. Create your first note!</div>';
        return;
    }
    
    // Filter notes
    let filteredNotes = notes;
    if (currentFilter === 'fav') {
        filteredNotes = notes.filter(note => note.isFav === true);
    }
    
    if (filteredNotes.length === 0) {
        notesList.innerHTML = '<div class="empty">⭐ No favorite notes found!</div>';
        return;
    }
    
    notesList.innerHTML = filteredNotes.map(note => `
        <div class="note-card ${note.isFav ? 'favorite' : ''}">
            <div class="note-fav ${note.isFav ? 'fav-true' : 'fav-false'}" onclick="toggleFavorite(${note.id}, ${!note.isFav})">
                ${note.isFav ? '⭐' : '☆'}
            </div>
            <div class="note-title">${escapeHtml(note.title)}</div>
            <div class="note-content">${escapeHtml(note.content.substring(0, 150))}${note.content.length > 150 ? '...' : ''}</div>
            <div class="note-actions">
                <button class="action-btn edit-btn" onclick="openEditModal(${note.id})">✏️ Edit</button>
                <button class="action-btn delete-btn" onclick="deleteNote(${note.id})">🗑️ Delete</button>
            </div>
        </div>
    `).join('');
}

// Create or Update note (POST or PUT)
saveBtn.onclick = async () => {
    const noteId = noteIdHidden.value;
    const noteData = {
        title: titleInput.value,
        content: contentInput.value,
        isFav: favCheckbox.checked
    };
    
    try {
        let response;
        if (noteId) {
            // PUT - Full Update
            response = await fetch(`${API_BASE_URL}/notes/${noteId}/`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(noteData)
            });
        } else {
            // POST - Create new
            response = await fetch(`${API_BASE_URL}/notes/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(noteData)
            });
        }
        
        if (response.ok) {
            resetForm();
            fetchNotes();
            showToast(noteId ? 'Note updated successfully!' : 'Note created successfully!');
        } else {
            const error = await response.json();
            alert('Error: ' + JSON.stringify(error));
        }
    } catch (error) {
        console.error('Error saving note:', error);
        alert('Error saving note. Make sure server is running!');
    }
};

// Toggle Favorite (PATCH - Partial Update)
window.toggleFavorite = async (id, newFavStatus) => {
    try {
        const response = await fetch(`${API_BASE_URL}/notes/${id}/`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ isFav: newFavStatus })
        });
        
        if (response.ok) {
            fetchNotes();
            showToast(newFavStatus ? 'Added to favorites! ⭐' : 'Removed from favorites!');
        }
    } catch (error) {
        console.error('Error toggling favorite:', error);
    }
};

// Delete note (DELETE)
window.deleteNote = async (id) => {
    if (confirm('Are you sure you want to delete this note?')) {
        try {
            const response = await fetch(`${API_BASE_URL}/notes/${id}/`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                fetchNotes();
                showToast('Note deleted successfully!');
            }
        } catch (error) {
            console.error('Error deleting note:', error);
            alert('Error deleting note!');
        }
    }
};

// Open Edit Modal (for PATCH/PUT)
window.openEditModal = async (id) => {
    try {
        const response = await fetch(`${API_BASE_URL}/notes/${id}/`);
        const note = await response.json();
        
        document.getElementById('edit-title').value = note.title;
        document.getElementById('edit-content').value = note.content;
        document.getElementById('edit-isFav').checked = note.isFav;
        
        editModal.style.display = 'block';
        
        // Update button click handler
        document.getElementById('update-btn').onclick = async () => {
            const updatedData = {
                title: document.getElementById('edit-title').value,
                content: document.getElementById('edit-content').value,
                isFav: document.getElementById('edit-isFav').checked
            };
            
            // Using PATCH for partial update (you can change to PUT if needed)
            const updateResponse = await fetch(`${API_BASE_URL}/notes/${id}/`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedData)
            });
            
            if (updateResponse.ok) {
                editModal.style.display = 'none';
                fetchNotes();
                showToast('Note updated successfully!');
            } else {
                alert('Error updating note!');
            }
        };
    } catch (error) {
        console.error('Error fetching note:', error);
    }
};

// Close modal
closeModal.onclick = () => {
    editModal.style.display = 'none';
};

window.onclick = (event) => {
    if (event.target === editModal) {
        editModal.style.display = 'none';
    }
};

// Reset form
function resetForm() {
    titleInput.value = '';
    contentInput.value = '';
    favCheckbox.checked = false;
    noteIdHidden.value = '';
    formTitle.textContent = 'Add New Note';
    cancelBtn.style.display = 'none';
}

// Cancel edit
cancelBtn.onclick = resetForm;

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        fetchNotes();
    });
});

// Toast notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #333;
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        z-index: 1000;
        animation: fadeIn 0.3s;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Load notes on page load
fetchNotes();