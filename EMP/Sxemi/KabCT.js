const img = document.querySelector("img"); // Выбираем первое изображение на странице

img.addEventListener("click", (event) => {
  // Получаем координаты верхнего левого угла изображения относительно документа
  const rect = img.getBoundingClientRect();

  // Координаты клика относительно окна браузера
  const clickX = event.clientX;
  const clickY = event.clientY;

  // Вычисляем координаты относительно изображения
  const relativeX = clickX - rect.left;
  const relativeY = clickY - rect.top;

  console.log("Координаты относительно изображения:");
  console.log(`X: ${relativeX} px`);
  console.log(`Y: ${relativeY} px`);
});

//
document.addEventListener("DOMContentLoaded", function () {
  const areas = document.querySelectorAll("area");
  const descriptionText = document.getElementById("text");
  const imageOutput = document.getElementById("image-output");

  areas.forEach((area) => {
    area.addEventListener("click", function (e) {
      const infoText = this.getAttribute("data-info");
      const imgSrc = this.getAttribute("data-img");

      descriptionText.innerHTML = infoText;
      imageOutput.innerHTML = "";

      if (imgSrc) {
        const imgElement = document.createElement("img");
        imgElement.src = imgSrc;
        imgElement.alt = this.getAttribute("alt") || "Изображение";
        imageOutput.appendChild(imgElement);
      }
    });
  });
});

//

document.addEventListener("DOMContentLoaded", function () {
  const areas = document.querySelectorAll("area");
  const highlightLayer = document.querySelector(".highlight-layer");

  areas.forEach((area) => {
    const highlight = document.createElement("div");
    highlight.className = "highlight";

    if (area.getAttribute("shape") === "poly") {
      highlight.classList.add("poly");
    }

    highlightLayer.appendChild(highlight);
    positionHighlight(highlight, area);
  });

  function positionHighlight(element, area) {
    const shape = area.getAttribute("shape");
    const coords = area.getAttribute("coords").split(",").map(Number);

    switch (shape) {
      case "rect":
        element.style.left = coords[0] + "px";
        element.style.top = coords[1] + "px";
        element.style.width = coords[2] - coords[0] + "px";
        element.style.height = coords[3] - coords[1] + "px";
        break;

      case "circle":
        const radius = coords[2];
        element.style.left = coords[0] - radius + "px";
        element.style.top = coords[1] - radius + "px";
        element.style.width = radius * 2 + "px";
        element.style.height = radius * 2 + "px";
        element.style.borderRadius = "50%";
        break;

      case "poly":
        const svg = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "svg",
        );
        svg.style.position = "absolute";
        svg.style.top = "0";
        svg.style.left = "0";
        svg.style.width = "100%";
        svg.style.height = "100%";
        svg.style.pointerEvents = "none";

        const polygon = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "polygon",
        );
        polygon.setAttribute("points", area.getAttribute("coords"));
        polygon.setAttribute("fill", "rgba(255, 255, 0, 0)");
        polygon.setAttribute("stroke", "yellow");
        polygon.setAttribute("stroke-width", "1");

        svg.appendChild(polygon);
        highlightLayer.appendChild(svg);
        break;
    }
  }
});

//

const block = document.querySelector(".text-container");
let scrollTop = block.scrollTop;
