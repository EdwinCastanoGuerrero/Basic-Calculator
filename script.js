
const buttons = document.querySelectorAll('[id^="btn_"]');
const display = document.querySelector('#display');

const mathOperationAndSymbols = {
    add: '+',
    sub: '-',
    multi: '*',
    div: '/'
}


let operation = '';

updateDisplay();

function updateDisplay() {
    if(operation === '') {
        display.textContent = '0';
    } else {
        display.textContent = operation;
    }
}


//funções

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        const symbol = e.target.id.split('_')[1];

        //clear
        if(symbol === 'reset') {
            operation = '';
            updateDisplay();
            return;
        }

        //digitos
        if(symbol.match(/^\d$/)) {
            operation += symbol;
            updateDisplay();
            return
        }

        //operadores
        if(['add', 'sub', 'multi', 'div'].includes(symbol)) {
            //se está vazia
            if(operation == '') return;

            //verifica se já existe outro simbolo
            if(operation.match(/[\+\-\*\/]$/)) return;

            operation += mathOperationAndSymbols[symbol];
            updateDisplay();

        }
    });
});