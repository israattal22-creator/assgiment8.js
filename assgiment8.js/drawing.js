const canvas = document.getElementById("drawCanvas");
    

    // Mouse Down
    canvas.addEventListener("mousedown", function (e) {
      drawing = true;
      ctx.beginPath();
      ctx.moveTo(e.offsetX, e.offsetY);
    });

    // Mouse Move
    canvas.addEventListener("mousemove", function (e) {
      if (!drawing) return;

      ctx.lineTo(e.offsetX, e.offsetY);
      ctx.strokeStyle = currenconst = canvas.getContext("2d");

    let drawing = false;
    let currentColor = "#000000";

    // Color change
    document.getElementById("colorPicker").addEventListener("change", function () {
      currentColor = this.value;
    });tColor;
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.stroke();
    });

    // Mouse Up
    canvas.addEventListener("mouseup", function () {
      drawing = false;
      ctx.closePath();
    });

    // Clear Canvas
    function clearCanvas() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    // Download Image
    function downloadImage() {
      const link = document.createElement("a");
      link.download = "my_drawing.png";
      link.href = canvas.toDataURL();
      link.click();
    }
  