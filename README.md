# Sustainable food delivery service - PRO1001 Frontend Essentials Exam
## 1 Project Description
#### Project Brief for the Sustainable Food Delivery Webshop: 
A sustainable food delivery service in Norway connects customers with fresh products from local farms. Customers can browse and order groceries online, with deliveries made directly to their homes from partner farms. The service emphasises sustainability and supporting local agriculture. Now, the company wants to enhance their online presence with a new webshop that highlights their commitment to sustainability while making the ordering process easy and intuitive for customers.

#### Task: 
Create an interactive website for the webshop. Implement the design provided in Figma, focusing on responsiveness, accessibility, and performance. 

### 1.1 What it does
The website created for FRAM uses HTML, CSS, JSON and JavaScript to create a responsive and interactive solution. This enables customers to navigate through several pages and sections to learn about FRAM, explore products and how they operate. The responsiveness enables all platforms to view their website and will adjust to desktop, tablets and mobile. Customers can also interact with the website's menu, chatbot, links, inputs and map.  

### 1.2 What problem it solves
The new website helps FRAM to enhance their online presence with a new webshop that highlights their commitment to sustainability. The problems are solved through an intuitive and responsive design. There is also easy access to information on products and popular products, their partners, order process, and a chatbot that can answer customer questions. 

### 1.3 The individual pages
There are three individual pages in this project which are the landing, product and chatbot pages. Each page has been designed according to the provided Figma design. Each page also has common and unique components, states and actions which will be described per page below. 

#### 1.3.1 Common components between the pages
* Header: Has the functionality of opening the navigation menu overlay and the FRAM logo as a link to redirect to the landing page. Hover effects and a click event listener on the hamburger icon. Basket has a hover effect, but no function. Used on all pages.
* Navigation menu: On pressing the hamburger menu in the header the navigation overlay is open and covers 33% on desktop and 100% on mobile, and covers full height on both displays. On desktop the menu opens from the left side and on mobile from the top. The hamburger menu shifts to a cross icon to indicate close. Cross icon has a hover effect and is clickable to close the menu. The menu has a list of options that will redirect and change on hover, and lets the customer go to either landing, products or chatbot pages. Checkout has no redirect, but has an effect on hover.  Used on all pages.
* Product items: Share common product data and most of the card creation in JavaScript and CSS. The CSS styling difference is layout and image aspect ratio. Products are filtered through popular to only display popular items on the landing page and all products on the product page. Only used on landing and product page. 
* Footer: Footer includes a form with inputs and a button. Inputs allow a customer to enter a name and an email address with a max length of 100 characters. Both inputs must be filled out to submit the form. The submit button has a hover effect that changes color. Only used on landing and product page.

#### 1.3.2 The landing page
The landing page introduces FRAM and is separated into four sections.
The hero section displays the FRAM logo and slogan. The next section is informational and provides two containers: seasonal selection and ask us about anything. These are functional and will redirect the user to either the product or chatbot page through the buttons. The ask about anything section deviates from the design, as it was more fitting to redirect the user to the chatbot according to its header. The section explaining "how it works" tells a customer how the order process works and FRAM's circular service. This section also lets the user go to the product page in the first step "order groceries" through a link. The last section "popular produce" displays all the current popular produce and has a carousel on both the desktop and mobile versions. The customer can swipe the carousel if the desktop screen is small or when using a mobile. The "add to basket" buttons have no function connected to the basket in the header for this version.     

#### 1.3.3 The product page
The product page has two sections, the assortments and their partnering farms. The assortment section displays all the products FRAM has to offer. This section has no function as well to add products to the basket. The buttons only provide visual feedback that they are clickable. The partnering farms section integrates a Google Maps map through an iframe and the location is set to focus on Braastad Gaard, according to the design. The map is usable and selectable when shifting through the page.

#### 1.3.4 The chat page
The chat page has one main section which is the chat window. This page integrates OpenAI as a chatbot that a customer can interact with. The chatbot always has a standard message and a logo beside it which welcome the customer first. The logo gives the customer a visible clue that this is the FRAM chatbot they are talking to. The icon and color of the chatbot will always be different from the customer message in the conversation. The chatbot does not know about FRAM in the current version, but remembers the conversation in the current session. The stages of the chatbot can cycle between thinking, response or an error message. In the thinking state, three dots will be shown in the chat before a response is generated. During thinking the send button is also disabled and changed to a cross icon. If a response is successfully generated, it will be shown in the chat. If a response fails, an error message will be shown in the chat.

#### 1.3.5 Lighthouse final reports
| Desktop     | Performance   | Accessibility | Best Practices | SEO         |
|:------------|:-------------:|:------------:|:-------------:|:-------------:|
| Landing page | 97           | 100          | 100           | 100           |
| Product page | 99           |  98          |  77           | 100           |
| Chat page    | 92           | 100          | 100           | 100           |

| Mobile      | Performance   | Accessibility | Best Practices | SEO         |
|:------------|:-------------:|:------------:|:-------------:|:-------------:|
| Landing page | 78           | 100          | 100           | 100           |
| Product page | 82           |  98          |  77           | 100           |
| Chat page    | 100          | 100          | 100           | 100           |


## 2 Setup & Installation
### 2.1 OpenAI API key
#### Recommended before getting the API key: 
Create a folder called ENV and a text file called key.txt. This was used during the project to place the API key safely into a folder hidden from GitHub during development and between testing. See section "4 Folder structure" for more information.

#### How to obtain the API key
1. First visit https://platform.openai.com/login .
2. Log in or create an account.
3. After logging in, go to "Manage" on the left hand panel and then press "API keys".
4. At the top right corner, click `create new secret key`.
5. Name it FRAM, choose your project or default, and an expiration date.
6. Press `create key` and copy the key to the "key.txt" file in the ENV folder.
7. Optionally: Use an existing API key and copy the key to the "key.txt" file in the ENV folder.

#### Where to place the API key
1. Open the folder JavaScript in VS Code and click on chat.js.
2. In the chat.js file, find the following code below.
```javascript
const API_KEY = "API_KEY_HERE";
```
3. From the "key.txt" file or your existing API key, copy and paste the key between the quotations. 
4. Start the project as described in "3 How to Run Locally" and visit the chat page to see if it is working.

#### How to test the error message
1. Open the folder JavaScript in VS Code and click on chat.js.
2. In the chat.js remove the API key between the quotations.
3. Start the project as described in "3 How to Run Locally" and visit the chat page.
4. Send a message in the chat  and the following message should appear `Failed to connect. Wait and try again later.`.

### 2.2 Google Maps
The only prerequisite for using Google Maps in this solution is to have an active internet connection. No API keys or installations are needed to make the map run as intended. 

### 2.3 Product data in JSON

#### Prerequisite:
To add more variable products you need to have available images of other products or download them. New images should be WebP or other formats that reduce the image size and ensure performance is maintained. New images should be placed in the "Images" folder. If the image is a link and not downloaded locally, make sure you have an active internet connection.

1. Open the folder JSON in VS Code and click on products.json.
2. Paste the code below into the product data after the latest product. 
3. Remember the comma before inserting a new product.
```JSON
{
    "prod_id": ID_NUMBER,
    "prod_title": "TITLE_OF_PRODUCT",
    "prod_price": PRICE_NUMBER,
    "prod_amount": AMOUNT_NUMBER,
    "prodImg":"/Images/PRODUCT_IMAGE",
    "alt_img":"ALTERNATIVE_TEXT",
    "popular": false
} 
```
4. Edit the values for the product data as wanted and save the file.
5. Reload the page or start the application. 
6. New products will always be visible on the products page, while popular products will be on both of the pages.

## 3 How to Run Locally
#### Prerequisite:
For this project Live Server has been actively used in development. Make sure you use Live Server or something similar to start the application. Go to extensions in VS Code and search for Live Server, find the one by Ritwick Dey, and install. Note: Google Maps and the chat will not work without an active internet connection.

### 3.1 How to run the application for desktop
1. In the project root folder find `index.html` and open this file in VS Code.
2. In VS Code in the bottom tab to the right, find `Go Live`.
3. The application will start and open in the browser.
4. Navigate freely through the website.

### 3.2 How to run the application for tablet or mobile
1. Follow the same steps as in 3.1 (No need to restart the application if it is already running).
2. Right click on the page and click inspect. 
3. From the tab bar at the top of the browser, find the screen size options.
4. Choose Tablet to check the first breakpoint or Mobile Large to Small.
5. Optionally: Set dimensions to Responsive.
6. From the right side of the website, drag the site towards the center to resize.
7. Navigate freely through the website.

## 4 Folder structure
```
* = Not included on GitHub
Exam PRO1001 Frontend Essentials/
├── .gitattributes
├── .gitignore
├── index.html
├── LICENSE
├── README.md
├── .vscode/*
├── CSS/
│   └── style.css
├── ENV/*
│   └── key.txt*
├── Fonts/
|    ├── Arimo/
|    │   └── Arimo-Regular.woff2
|    └── Frank_Ruhl_Libre/
|        └── FrankRuhlLibre-VariableFont_wght.woff2
├── HTML/
|   ├── chatbot.html
│   └── product.html
├── Images/
│   └── All the images
├── JavaScript/
|   ├── chat.js
│   └── index.js
└── JSON/
    └── products.json
```
## 5 Known Limitations
The first limitation for this project is its dependency on internet access for API calls to OpenAI and connection to Google Maps. There is no backend for this project or a database as this was not necessary. The API key is also exposed in the JavaScript and is not protected in the current build. This is a limitation if the website were to be deployed.

##### Other limitations 
The first issue I was not able to fix properly was the layout shift on the product page. Due to the dynamic loading of product items, the partner section moves down upon site visit when the product data was loaded. This had an effect on the performance score and decreased the site performance. To increase the performance, a set minimum height of 100vh was implemented and resolved the problem. However, I feel like this only resolved the problem temporarily.<br>
<br>
Image sizes could be reduced even more, but not a huge limitation at this stage. However, with more time this could be optimized and maybe increase performance.<br>
<br>
Google Maps adjustments are very limited as it is not integrated through an API, only an iframe. The current integration only has a few parameters to adjust. There are also a lot of third party cookies complaints by the Lighthouse report which affect the best practices score.

## 6 Future Improvements
For future improvements I would first fix the Google Maps integration. I would like to have the option to adjust this even more and apply best practices.<br>
<br>
The layout shift issue on the product page could be resolved and I would like to have a bit more time researching other options, fixes or solutions. I feel backtracking to hardcoding the product cards is still not the best option. Therefore, this would be a priority for future improvements<br>
<br> 
For the UI I would like to add more animations and states to give the customer visual clues and feedback of what's happening. For example in the textarea for the chat, the arrow could have a bounce animation when the customer has entered some text. This could be a visual clue that the message is ready to be sent. The arrow could shift to point towards the textarea as well if the textarea was empty. Overall, I would like to explore more options that give the customer visible clues and feedback.<br>

Finally, I would like to develop the checkout page with all the functionalities. For this page, the product card buttons have to be functional and add the actual products to the basket. Clicking the checkout in the navigation menu or the basket icon in the header would lead to this page. The page could include every product listed with the options to delete or add to the amount. This would affect the total in the checkout as well.
