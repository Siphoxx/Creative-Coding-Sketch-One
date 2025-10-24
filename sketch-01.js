//Import the canvas-sketch library for creating generative art
const canvasSketch = require("canvas-sketch");

//Configuration settings for the canvas
const settings = {
  dimensions: [600, 600],
  dimensions: "A4",
  pixelPerInch: 300,
  orientation: "landscape",
};

//Main sketch function that returns a render function
const sketch = () => {
  return ({ context, w, h }) => {
    context.fillStyle = "blue";
    context.fillRect(0, 0, w, h);

    // Draw a large rectangle
    context.beginPath();
    context.rect(100, 100, 400, 400);
    context.stroke();

    //Create a 5x5 grid of squares
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < 5; j++) {
        const w = 60;
        const h = 60;
        const gap = 20;

        //Position for current square
        let x = 100 + (w + gap) * i;
        let y = 100 + (h + gap) * j;

        //Draw the outer square
        context.beginPath();
        context.rect(x, y, w, h);
        context.stroke();

        //Randomly decide where to draw an inner square(50% chance)
        if (Math.random() > 0.5) {
          context.beginPath();
          //DRaw smaller inner square with 8px inset from all sides
          context.rect(x + 8, y + 8, w - 16, h - 16);
          context.stroke();
        }
      }
    }
  };
};

//Initialize the sketch with the provided settings
canvasSketch(sketch, settings);
