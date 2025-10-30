const $btn = document.getElementById('btn-kick');
const $btnU = document.getElementById('btn-ultimate');

const character = {
    name: 'Pikachu',
    defaultHP: 100,
    damageHP: 100,
    defaultEnergy: 10,
    energy: 0,
    elHP: document.getElementById('health-character'),
    elProgressbar: document.getElementById('progressbar-character'),
}

const enemy = {
    name: "Charmander",
    defaultHP: 100,
    damageHP: 100,
    elHP: document.getElementById('health-enemy'),
    elProgressbar: document.getElementById('progressbar-enemy'),
}

$btn.addEventListener('click', function() {
    console.log('Kick');
    changeHP(random(20), character);
    changeHP(random(20), enemy);
    changeEnergy(random(4));
});

$btnU.addEventListener('click', function() {
    console.log('ULTIMATE!');
    changeHP(random(40) + 20, enemy);
    character.energy = 0;
    renderEnergy();
    $btnU.disabled = true;
});

function init() {
    console.log('Start Game!');
    renderHP(character);
    renderHP(enemy);
    renderEnergy();
    $btnU.disabled = true;
}

function renderHP(person) {
    renderHPLife(person);
    renderProgressbarHP(person);
}

function renderHPLife(person) {
    person.elHP.innerText = person.damageHP + ' / ' + person.defaultHP;
}

function renderProgressbarHP(person) {
    person.elProgressbar.style.width = person.damageHP + '%';

    if (person.damageHP > 65) {
        person.elProgressbar.style.background = 'light-green';
    } else if (person.damageHP > 35) {
        person.elProgressbar.style.background = 'yellow';
    } else {
        person.elProgressbar.style.background = 'red';
    }
}

function renderEnergy() {
    const $character = document.getElementById('energy-character');
    $character.innerText = character.energy + ' / ' + character.defaultEnergy;
}

function changeHP(count, person) {
    if (person.damageHP < count) {
        person.damageHP = 0;
        alert('Бедный ' + person.name + ' проиграйл бой!');
        $btn.disabled = true;
        $btnU.disabled = true;
    } else {
        person.damageHP -= count;
    }

    renderHP(person);
}

function changeEnergy(count) {
    if (character.energy < character.defaultEnergy) {
        character.energy += count;
        if (character.energy >= character.defaultEnergy) {
            character.energy = character.defaultEnergy;
            $btnU.disabled = false;
        }
    }

    renderEnergy();
}

function random(num) {
    return Math.ceil(Math.random() * num);
}

init();