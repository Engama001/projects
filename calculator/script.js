    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.button');
    const clearButton = document.getElementById('clear');
    const equalButton = document.getElementById('equal');
    let currentInput = '';

    buttons.forEach(button => {
      button.addEventListener('click', () => {
        const value = button.dataset.value;
        if (value) {
          if (currentInput === '0' && value !== '.') {
            currentInput = value;
          } else {
            currentInput += value;
          }
          display.textContent = currentInput;
        }
      });
    });

    clearButton.addEventListener('click', () => {
      currentInput = '';
      display.textContent = '0';
    });

    equalButton.addEventListener('click', () => {
      try {
        const result = eval(currentInput);
        display.textContent = result;
        currentInput = result.toString();
      } catch (error) {
        display.textContent = 'Error';
        currentInput = '';
      }
    });