document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.getElementById('searchForm');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    // Only run if the search bar elements exist on the page
    if (searchForm && searchInput && searchResults) {
        
        searchForm.addEventListener('submit', function(event) {
            // Prevent the default form submission (which reloads the page)
            event.preventDefault(); 
            
            // Get the value entered by the user
            const query = searchInput.value.trim();

            if (query) {
                // Display the search query in the results section
                searchResults.innerHTML = 'Searching for: **"' + query + '"**...';
                
                // Optional: You could add AJAX calls or more complex logic here
                // For now, we'll just show a success message after a short delay
                setTimeout(() => {
                    searchResults.innerHTML = 'Showing local results for: **"' + query + '"**';
                }, 1000); 

            } else {
                // Handle empty search submission
                searchResults.innerHTML = 'Please enter a food item to search.';
            }
        });
    }
});