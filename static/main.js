// Client-side form validation
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('addForm');
    const taskInput = document.getElementById('taskTitle');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            const title = taskInput.value.trim();
            
            if (title === '') {
                e.preventDefault();
                alert('Le titre de la tâche ne peut pas être vide!');
                taskInput.focus();
                return false;
            }
        });
    }
    addSearchFilter();
});

// Search filter function
function addSearchFilter() {
    // Create search input
    const container = document.querySelector('.container');
    const searchDiv = document.createElement('div');
    searchDiv.className = 'search-container';
    searchDiv.innerHTML = '<input type="text" id="searchInput" placeholder="Rechercher une tâche...">';
    
    const h2 = container.querySelector('h2');
    h2.insertAdjacentElement('afterend', searchDiv);
    
    // Add search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const taskItems = document.querySelectorAll('.task-item');
            
            taskItems.forEach(function(item) {
                const taskTitle = item.querySelector('.task-title').textContent.toLowerCase();
                
                if (taskTitle.includes(searchTerm)) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }
}
