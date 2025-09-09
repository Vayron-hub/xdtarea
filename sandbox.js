const axios = require('axios');

axios.get('https://openlibrary.org/people/mekBot/books/want-to-read.json', {
    headers: {
        'User-Agent': 'Node.js'
    }
})
    .then((response) => {
        let data = [];
        response.data.reading_log_entries.forEach(element => {
            console.log(element.work);
            data.push({"title": element.work.title,
                "author": element.work.authors[0].name,
                "published": element.work.first_publish_year
            });
        });
        console.log(data)
        return data;
    })
    .catch((error) => {
        console.log(`Error message: ${error.message}`);
        if (error.response) {
            console.log(`Response status: ${error.response.status}`);
            console.log(`Response data: ${JSON.stringify(error.response.data)}`);
        }
    });