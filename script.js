canvas = document.getElementById('myCanvas');
toolbox = canvas.getContext('2d');

toolbox.fillStyle = 'black';
toolbox.strokeStyle = 'white';
toolbox.lineWidth = 10;

toolbox.fillRect(150, 200, 200, 100);
toolbox.strokeRect(150, 200, 200, 100);
toolbox.clearRect(245, 245, 10, 10);