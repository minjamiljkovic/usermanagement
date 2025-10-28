export const getUsers = () => {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();

        xhr.open('GET', 'https://jsonplaceholder.typicode.com/users', true);

        xhr.onload = function () {
            if (xhr.status >= 200 && xhr.status < 300) {
                try {
                    const data = JSON.parse(xhr.responseText);
                    resolve(data);
                } catch (error) {
                    reject(new Error('Error'));
                }
            } else {
                reject(new Error('Error'));
            }
        };

        xhr.onerror = function () {
            reject(new Error('On error'));
        };

        xhr.ontimeout = function () {
            reject(new Error('On Timeout'));
        };

        xhr.timeout = 10000;

        xhr.send();
    });
};