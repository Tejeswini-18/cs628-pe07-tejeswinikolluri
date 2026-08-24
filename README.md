# Cities Application – Input Process Output Report

# Input

The Cities application accepts user input through the Add City form. Users can enter a city name, country name, and population information. The application also accepts user interaction when a city name is selected from the cities list. These inputs allow users to create new city records and view information about existing cities within the application.

# Process

The application is developed using React and React Router. When a user submits the Add City form, React updates the application's state and stores the new city information. React Router manages navigation between pages and handles nested routing for city details. The useParams hook retrieves the selected city identifier from the URL and locates the corresponding city data. After a city is added, the application automatically redirects the user back to the Cities List page.

# Output

The application displays a list of cities, detailed information for selected cities, and confirmation of newly added cities through the updated list. Users can easily navigate between screens and view city details within the same page layout.
