document.addEventListener('DOMContentLoaded', function () {
    const timeframeButtons = document.querySelectorAll('.timeframe button');
    const cards = document.querySelectorAll('.card');

    let data = [];

    // Fetch data from data.json
    fetch('data.json')
        .then(response => response.json())
        .then(jsonData => {
            data = jsonData;
            updateCards('weekly'); // default view
        })
        .catch(error => console.error("Error loading data:", error));

    // Add event listeners to buttons
    timeframeButtons.forEach(button => {
        button.addEventListener('click', function () {
            timeframeButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const timeframe = this.dataset.timeframe;
            updateCards(timeframe);
        });
    });

    // Function to update cards with new data
    function updateCards(timeframe) {
        cards.forEach(card => {
            const category = card.dataset.category.toLowerCase();
            const activityData = data.find(item => item.title.toLowerCase() === category);

            if (activityData) {
                const timeData = activityData.timeframes[timeframe];
                const currentHours = card.querySelector('.current-hours');
                const previousHours = card.querySelector('.previous-hours');

                currentHours.textContent = `${timeData.current}hrs`;

                let previousText = '';
                switch (timeframe) {
                    case 'daily':
                        previousText = 'Yesterday';
                        break;
                    case 'weekly':
                        previousText = 'Last Week';
                        break;
                    case 'monthly':
                        previousText = 'Last Month';
                        break;
                }

                previousHours.textContent = `${previousText} - ${timeData.previous}hrs`;
            }
        });
    }
});
