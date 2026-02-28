let random = Math.random() * 1000000
console.log(random);

let number = Math.floor(Math.random() * 1000000)
console.log(number);
console.log(`2026${number}`);

const matricNumbers = []


function generateMatric() {
    const matric = `2026${Math.floor(Math.random() * 1000000)}`
    // display.innerHTML += `${matric}`
    matricNumbers.push(matric)
    console.log(matricNumbers);
    const display = document.getElementById('display')

    display.innerHTML = ''

    for (let i = 0; i < matricNumbers.length; i++) {
        display.innerHTML += `<div class="card col-3 my-1 d-flex justify-content-between">
            <span>${matricNumbers[i]}</span>
            <span class="ms-auto fw-bold" onclick="showOptions(${i})">X</span>
        </div>`
    }
}

function showOptions(matId) {
    const options = document.getElementById('options')
    options.innerHTML = `<span>Are you sure you want to delete this item</span>
    <div>
    <button onclick="deleteMatric(${matId})" class="btn btn-danger">Yes</button>
    <button onclick="decline()" class="btn btn-success">No</button>
    </div>`

    options.style.display = 'block'
}

function decline() {
    options.style.display = 'none'
}

function deleteMatric(matId) {
    matricNumbers.splice(matId, 1);
    display.innerHTML = ''
    for (let i = 0; i < matricNumbers.length; i++) {
        display.innerHTML += `<div class="card col-3 my-1 d-flex justify-content-between">
            <span>${matricNumbers[i]}</span>
            <span class="ms-auto fw-bold" onclick="showOptions(${i})">X</span>
        </div>`
    }
    options.style.display = 'none'
}