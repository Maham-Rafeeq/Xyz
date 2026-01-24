function changeColor() {
            // Generate random colors
            const textColor = '#' + Math.floor(Math.random()*16777215).toString(16);
            const bgColor = '#' + Math.floor(Math.random()*16777215).toString(16);
            const buttonColor = '#' + Math.floor(Math.random()*16777215).toString(16);
            
            // Change heading and paragraph color
            document.getElementById('heading').style.color = textColor;
            document.getElementById('paragraph').style.color = textColor;
            
            // Change body background
            document.body.style.background = bgColor;
            
            // Change button color
            document.querySelector('button').style.background = buttonColor;
            
            // Change color info field background
            document.getElementById('colorInfo').style.background = buttonColor;
            document.getElementById('colorInfo').style.color = 'white';
            
            // Display current colors
            document.getElementById('colorInfo').innerHTML = 
                'Text: ' + textColor + ' | Background: ' + bgColor + ' | Button: ' + buttonColor;
        }