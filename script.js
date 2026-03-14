// Initialize the EqEditor TextArea with the toolbar and output
const textarea = new EqEditor.TextArea('latexInput')
    .addToolbar(new EqEditor.Toolbar('toolbar'), true)
    .addOutput(new EqEditor.Output('output'));

// Function to update output image visibility
function updateOutputImage() {
    const img = document.getElementById('output');
    const alternativeImage = "no-result.jpg"; // Replace with your alternative image URL

    if (!img.src || img.src.includes("null")) {
        img.src = alternativeImage; // Set the alternative image
        document.querySelector(".down").setAttribute("disabled","")
        document.querySelector("#copyButton").setAttribute("disabled","")
        
    }
 
        
}

// Function to copy image as blob to clipboard
async function copyImage() {
    const img = document.getElementById('output');

    if (img.src) {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);

        canvas.toBlob(async (blob) => {
            try {
                await navigator.clipboard.write([
                    new ClipboardItem({ "image/png": blob })
                ]);
            } catch (err) {
                console.error('Failed to copy image: ', err);
            }
        }, "image/png");
    } else {
        alert("No valid image to copy!");
    }
}

// Function to update download link
function updateDownloadLink() {
    const imgSrc = document.getElementById('output').src
    document.querySelector('.down').setAttribute("href", imgSrc.replace("svg.image", "svg.download"));
    document.getElementById('latexLink').textContent = imgSrc
    if (!imgSrc.includes("no-result")){
        document.querySelector(".down").removeAttribute("disabled")
        document.querySelector("#copyButton").removeAttribute("disabled")
        
    }
    
}

// Create a MutationObserver to watch for attribute changes
const img = document.getElementById('output');
const observer = new MutationObserver(() => {
    updateOutputImage(); // Call to update the output display
    updateDownloadLink(); // Update download link
});

// Configure the observer to watch for changes  attributes of the image
observer.observe(img, { attributes: true });

// Add event listener for the copy button
document.getElementById('copyButton').addEventListener('click', copyImage);

// Initial call to set the default output
updateOutputImage();
async function copyImage() {
    const img = document.getElementById('output');
    const notification = document.getElementById('notification');

    if (img.src) {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);

        canvas.toBlob(async (blob) => {
            try {
                await navigator.clipboard.write([
                    new ClipboardItem({ "image/png": blob })
                ]);

                // Show notification
                notification.style.opacity = 1;
                notification.style.display = "block";
                notification.textContent = "ფოტო დაკოპირებულია!"
                // Hide notification after 2 seconds
                setTimeout(() => {
                    notification.style.opacity = 0;
                    setTimeout(() => {
                        notification.style.display = "none";
                    }, 500); // Delay to match the opacity transition
                }, 2000);
            } catch (err) {
                console.error('Failed to copy image: ', err);
            }
        }, "image/png");
    } else {
        alert("No valid image to copy!");
    }
}

function copyDivToClipboard(divId) {
    const div = document.getElementById(divId);
    const range = document.createRange();
    range.selectNode(div);
    window.getSelection().removeAllRanges(); // Clear current selection
    window.getSelection().addRange(range); // Select the text
    try {
        const successful = document.execCommand('copy');
        const notification = document.getElementById('notification');
        
        if (successful) {
            // Show notification
            notification.style.opacity = 1;
            notification.style.display = "block";
            notification.textContent = "URL დაკოპირებულია!"
            // Hide notification after 2 seconds
            setTimeout(() => {
                notification.style.opacity = 0;
                setTimeout(() => {
                    notification.style.display = "none";
                }, 500); // Delay to match the opacity transition
            }, 2000);
        } else {
            console.error('Failed to copy text: ', successful);
        }
    } catch (err) {
        console.error('Error copying text: ', err);
    }
    window.getSelection().removeAllRanges(); // Deselect the text
}

document.querySelector(".down").addEventListener("click", (event) => {
    const lnk = event.target.getAttribute("href"); // Use event.target to access the element
    if (!lnk.includes("no-result.jpg")) {
        window.location.href = lnk
    }
});
