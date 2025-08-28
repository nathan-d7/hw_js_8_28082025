console.log('HW 8');

/*1 Напишите программу, которая генерирует случайным образом новый пароль, состоящий из 8 чисел (параметром можно задавать длину) и возвращает результат. 
По желанию, доработайте функцию: сделайте генератор паролей из латинских символов, целых чисел и специальных символов: 
_-&*^$#@+; минимум один большой символ, одна цифра, один спец. символ.*/

function createPass(length = +prompt('Введите длину пароля')) {

    let symbolsStr = '_-&*^$#@+';
    let digitsStr = '0123456789';
    let fullStr = ('abcdefghijklmnopqrstuvwxyz'.concat(symbolsStr, digitsStr));
    let res = '';

    for (let i = 0; i < length; i++) {

        let randomIndex = Math.floor(Math.random() * fullStr.length);
        res += fullStr[randomIndex];
    }

    res = res.split('');
   
  
    for (let j = 0; j < res.length; j++) {

        let randomToUpCase = +(Math.random()).toFixed(0);
    
        if ((res[j].charCodeAt() >= 97) && (res[j].charCodeAt() <= 122)) {
        
            if (randomToUpCase) {
                res[j] = res[j].toUpperCase();
            } 
        }
        
    }

    if (!/[a-z]/.test(res.join(''))) {
        
        let randIn;

        do {
           randIn = Math.floor(Math.random() * res.length);
        } while (!/[A-Z]/.test(res[randIn])); 
        
        res[randIn] = res[randIn].toLowerCase();
        
    }
        
    let isSymbol = false;
    let isDigit = false;

    for (let i = 0; i < digitsStr.length; i++) {
        if (res.indexOf(digitsStr[i]) != -1) {
            isDigit = true;
            break;
        }
    }

    for (let i = 0; i < symbolsStr.length; i++) {
        if (res.indexOf(symbolsStr[i]) != -1) {
            isSymbol = true;
            break;
        }
    }

   let randomIndex = Math.floor(Math.random() * res.length);

   if(!isDigit) {
        let randomDigit = digitsStr[Math.floor(Math.random() * digitsStr.length)];
        res[randomIndex] = randomDigit;
   }

   if(!isSymbol) {
        let randomSymbol = symbolsStr[Math.floor(Math.random() * symbolsStr.length)];
        res[randomIndex] = randomSymbol;
   }

   return res.join('');

}


console.log(createPass());

/*2. Создайте функцию, которая создает произвольный HTML-элемент в <body> в виде круга/овала/квадрата/прямоугольника. 
Функция должна принимать параметры: width, height, radius, color; создавать запись 
"<div style="width: 200px; height: 100px, border-radius: 5px; background-color: red;"></div>".
Данное значение добавляйте через document.write
*/

function createFigure(width = 0, height = 0, radius = 0, color = 0) {

    let max = 500;
    let min = 50;

    if (width == 0 && height == 0 && radius == 0 && color == 0) {

        figure = (prompt('Какую фигуры вы хотите получить?', 'рандомную, треугольник')).toLowerCase();

        let colorStr = '';

        for (let i = 0; i < 6; i++) {
            let randomDigit = Math.round(Math.random() * 9);
            colorStr += randomDigit;

        }

        color = '#' + colorStr;


        if (width == 0 && height == 0 && radius == 0 && (/(рандомную)|(рандомную,)|(рандомную, )/.test(figure))) {


            height = Math.round(Math.random() * (max - min) + min);
            radius = Math.round(Math.random() * 100);
            width = Math.round(Math.random() * (max - min) + min);
            
            
            document.write(`<div style="width: ${width}px; height: ${height}px; border-radius: ${radius}%; background-color: ${color};"></div>`);
        }

        if (/(треугольник)|(треугольник )/.test(figure)) {

            let borderWidth = Math.round(Math.random() * (max - min) + min);
        
            document.write(`<div style="width: ${width}px; height: ${height}px; border: ${borderWidth}px solid ${color}; border-top: ${borderWidth}px solid transparent; border-inline: ${borderWidth}px solid transparent"></div>`);
        }
    } else {
        document.write(`<div style="width: ${width}px; height: ${height}px; border-radius: ${radius}%; background-color: ${color};"></div>`);
    }
   
}

// createFigure(200, 100, 20, '#109dd0ff');
createFigure();

