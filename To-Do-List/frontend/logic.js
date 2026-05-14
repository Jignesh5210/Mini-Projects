const todo = document.getElementById('data')
const button1 = document.querySelector('.btn1')

const listContainer = document.querySelector('.list')

let newData;

const sendData = async () => {
    const data = todo.value.trim();
    if (!data) return alert("Please enter a todo item!");

    try {
        const response = await fetch("http://localhost:5000/api/users", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ todoData: data })
        });

        if (!response.ok) {
            console.log("Failed to Add Data");
            return;
        }

        todo.value = '';
        await getData();
    } catch (error) {
        console.log("Error sending data:", error);
    }
};

const getData = async () => {
    try {
        // FIX: Changed https to http
        const response = await fetch("http://localhost:5000/api/users", {
            method: 'GET'
        })

        if (!response.ok) {
            console.log("Failed to Get Data")
            return;
        }

        newData = await response.json()


        if (listContainer) {
            listContainer.innerHTML = '';

            newData.forEach(item => {

                const row = document.createElement('div');
                row.className = 'list-class';


                row.innerHTML = `
                    <ul class="list-Data">
                        <li>${item.todoData}</li>
                    </ul>
                    <div>
                        <button class="btn2" type="button">Remove</button>
                    </div>
                `;

                const deleteBtn = row.querySelector('.btn2');

                deleteBtn.addEventListener('click', () => {
                    console.log("You clicked Remove for:", item.todoData, " | ID:", item._id);
                    deleteData(item._id);
                });

                // 3. Put the finished box on the screen
                listContainer.appendChild(row);
            });
        }

        return newData
    } catch (error) {
        console.log("Error in server", error)
    }
}



const deleteData = async (id) => {
    const item_id = id
    try {
        console.log("Sending DELETE request for ID:", item_id);

        const response = await fetch(`http://localhost:5000/api/users/${item_id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            console.log("Failed to delete data")
            return;
        }
        await getData();

    } catch (error) {
        console.log("Error deleting data:", error);
    }
}

button1.addEventListener('click', sendData)


getData();