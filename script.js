let filters ={
    Brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
     
    },
    Contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"

    },
    // Exposure: {
    //     value: 100,
    //     min: 0,
    //     max: 200,
    //     unit: "%"
     
    // },
    Saturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
     
    },
    HueRotation: {
        value: 0,
        min: 0,
        max: 360,
        unit: "deg"
    
    },
    Blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: "px"
    },
    Grayscale: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
     
    },
    Sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
     
    },
    Opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: "%"
     
    },
    Invert: 
    {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
     
    },
}

const imageCanvas = document.querySelector("#image-canvas")
const imgInput = document.querySelector("#image-input")
const canvasCtx = imageCanvas.getContext("2d")
const resetButton = document.querySelector("#reset-btn")
const downloadButton = document.querySelector("#download-btn")
const presetsContainer = document.querySelector(".presets")
let file = null
let image = null

const filtersContainer = document.querySelector(".filters")

function createFilterElement( name,  value, min, max, unit="%") {

    const div = document.createElement("div")
    div.classList.add("filter")

    const input = document.createElement("input")
    input.type = "range"
    input.min = min
    input.max = max
    input.value = value
    input.id = name

    const p = document.createElement("p")
    p.innerText = name

    div.appendChild(p)
    div.appendChild(input)

    input.addEventListener("input", (event) => {
        filters[ name ].value = input.value
        applyFilters()
    })

    return div
}

function createFilters(){
Object.keys(filters).forEach(key => {

    const filterElement = createFilterElement(key,  filters[ key ].value, filters[ key ].min, filters[ key ].max, filters[ key ].unit)
    filtersContainer.appendChild(filterElement)


})

}



imgInput.addEventListener("change", (event) => {

    const file = event.target.files[ 0 ]
    const imagePlaceholder = document.querySelector(".placeholder")
    imageCanvas.style.display = "block"
    imagePlaceholder.style.display = "none"

    const img = new Image()
    img.src = URL.createObjectURL(file)

    img.onload = () => {

        image = img
        imageCanvas.width = img.width
        imageCanvas.height = img.height
        canvasCtx.drawImage(img, 0,0,)

        applyFilters()

    }

})

function applyFilters(){
    if (!image) return;

    canvasCtx.clearRect(0,0, imageCanvas.width, imageCanvas.height)
    canvasCtx.filter = `
    brightness(${filters.Brightness.value}${filters.Brightness.unit})
    contrast(${filters.Contrast.value}${filters.Contrast.unit})
    saturate(${filters.Saturation.value}${filters.Saturation.unit})
    hue-rotate(${filters.HueRotation.value}${filters.HueRotation.unit})
    blur(${filters.Blur.value}${filters.Blur.unit})
    grayscale(${filters.Grayscale.value}${filters.Grayscale.unit})
    sepia(${filters.Sepia.value}${filters.Sepia.unit})
    opacity(${filters.Opacity.value}${filters.Opacity.unit})
    invert(${filters.Invert.value}${filters.Invert.unit})
    
    `
    canvasCtx.drawImage(image,0,0)

}

resetButton.addEventListener("click",()=> {
    filters ={
    Brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
     
    },
    Contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"

    },
    // Exposure: {
    //     value: 100,
    //     min: 0,
    //     max: 200,
    //     unit: "%"
     
    // },
    Saturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
     
    },
    HueRotation: {
        value: 0,
        min: 0,
        max: 360,
        unit: "deg"
    
    },
    Blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: "px"
    },
    Grayscale: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
     
    },
    Sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
     
    },
    Opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: "%"
     
    },
    Invert: 
    {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
     
    },
}

filtersContainer.innerHTML = ""
createFilters()
applyFilters()
})

createFilters()

downloadButton.addEventListener("click", () => {
    const link = document.createElement("a")
    link.download = "edited-image.png"
    link.href = imageCanvas.toDataURL()
    link.click()
})


const presets = {

  Drama: {
    Brightness: 105,
    Contrast: 140,
    Saturation: 120,
    HueRotation: 0,
    Blur: 0,
    Grayscale: 0,
    Sepia: 0,
    Opacity: 100,
    Invert: 0
  },

  Vintage: {
    Brightness: 110,
    Contrast: 90,
    Saturation: 80,
    HueRotation: 10,
    Blur: 0,
    Grayscale: 0,
    Sepia: 35,
    Opacity: 100,
    Invert: 0
  },

  OldSchool: {
    Brightness: 95,
    Contrast: 120,
    Saturation: 70,
    HueRotation: -5,
    Blur: 0,
    Grayscale: 20,
    Sepia: 25,
    Opacity: 100,
    Invert: 0
  },

  Moody: {
    Brightness: 90,
    Contrast: 130,
    Saturation: 85,
    HueRotation: 0,
    Blur: 0,
    Grayscale: 10,
    Sepia: 5,
    Opacity: 100,
    Invert: 0
  },

  WarmGlow: {
    Brightness: 115,
    Contrast: 105,
    Saturation: 130,
    HueRotation: 5,
    Blur: 0,
    Grayscale: 0,
    Sepia: 15,
    Opacity: 100,
    Invert: 0
  },

  ColdBlue: {
    Brightness: 100,
    Contrast: 110,
    Saturation: 90,
    HueRotation: 200,
    Blur: 0,
    Grayscale: 0,
    Sepia: 0,
    Opacity: 100,
    Invert: 0
  },

  BlackAndWhite: {
    Brightness: 105,
    Contrast: 135,
    Saturation: 0,
    HueRotation: 0,
    Blur: 0,
    Grayscale: 100,
    Sepia: 0,
    Opacity: 100,
    Invert: 0
  },

  Faded: {
    Brightness: 120,
    Contrast: 80,
    Saturation: 70,
    HueRotation: 0,
    Blur: 0,
    Grayscale: 0,
    Sepia: 10,
    Opacity: 100,
    Invert: 0
  },

  Pop: {
    Brightness: 110,
    Contrast: 120,
    Saturation: 150,
    HueRotation: 0,
    Blur: 0,
    Grayscale: 0,
    Sepia: 0,
    Opacity: 100,
    Invert: 0
  },

  Cinematic: {
    Brightness: 95,
    Contrast: 135,
    Saturation: 90,
    HueRotation: 350,
    Blur: 0,
    Grayscale: 5,
    Sepia: 0,
    Opacity: 100,
    Invert: 0
  }
};

 Object.keys(presets).forEach(presetName => {
    const presetButton = document.createElement("button")
    presetButton.innerText = presetName
    presetButton.style.padding ="10px"
    presetButton.style.borderRadius = "4px"
    presetButton.style.border = "none"
    presetsContainer.appendChild(presetButton)

    presetButton.addEventListener('click',()=> {

        const preset = presets[presetName]

        Object.keys(preset).forEach(filterName => {
            filters[ filterName ].value = preset [ filterName]
        })

        applyFilters()

        filtersContainer.innerHTML = ""
        createFilters()


    })
 })
