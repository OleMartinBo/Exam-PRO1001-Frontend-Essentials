# Sustainable food delivery service - PRO1001 Frontend Essentials Exam
## 1 Project Description
#### Project Brief for the Sustainable Food Delivery Webshop: 
A sustainable food delivery service in Norway connects customers with fresh products from local farms. Customers can browse and order groceries online, with deliveries made directly to their homes from partner farms. The service emphasises sustainability and supporting local agriculture. Now, the company wants to enhance their online presence with a new webshop that highlights their commitment to sustainability while making the ordering process easy and intuitive for customers.

#### Task: 
Create an interactive website for the webshop. Implement the design provided in Figma, focusing on responsiveness, accessibility, and performance. 

### 1.1 What it does
The website created for FRAM uses HTML, CSS, JSON and JavaScript to create responsive and interactive solution. This enables customer to navigate through several pages and sections to learn about FRAM, explore products and how they operate. The responsiveness enables all platforms to view their website and will adjust to desktop, tablets and mobile. Customers can also interact with the websites menu, chat, and map.  

### 1.2 What problem it solves
The new website helps FRAM to enhance their online presence with a new webshop that highlights their commitment to sustainability. The problems is solved through a intuitive and responsive design. There is also easy access to information on products and popular products, their partners, order process, and a chatbot that can answer customer questions. 

### 1.3 The individual pages
There are three individual pages in this project which are the landing, product and chatbot page. Each page has been designed according to the provided Figma design. Each page also has common and unique components, states and actions which will be descirbed per page below. 

#### 1.3.1 Common components between the page
* Header: Has the functionality of opening the navigation menu overlay and the FRAM logo as a link to redirect to the landing page. Hover and click event listener on the hamburger icon. Basket has hover effect, but no function. Used on all pages.
* Navigation menu: On pressing the hamburger menu in the header the navigation overly is open and cover 33% on desktop and 100% on mobile, covers full height on both displays. On desktop the menu open from the left side and on mobile form the top. The hamburger menu shifts to an cross icon to indicate close. Cross icon has hover effect and is clickable to close the menu. Has list of options that will redirect and change on hover, which let the customer go to either landing page, products or chatbot. Checkout has no redirect, but has an effect on hover.  Used on all pages.
* Product items: Share common product data and most of the card creation in CSS. The css styling difference is layout and image aspect ratio. Products is filtered through popular to only display popular items on the landing page and all products on the product page. Only used on landing and product page. 
* Footer: Footer includes a form with inputs and a button. Inputs allow a customer to enter a name and an email address with a max length of 100 characters. Both inputs must be filled out to submit the form. Submit button has hover effect that changes color. Only used on landing and product page.

#### 1.3.2 The landing page
The landing page introduces FRAM and is separated into four sections.
The hero section displays the FRAM logo and its slogan. The next section is informational and provide two containers: seasonal selection and ask us about anything. These are functional and will redirect the user to either the product or chatbot page through the buttons. The ask about anything section deviate from the design,  as it was more fitting to redirect the user to the chatbot according to its header. The section explaining "how it works" tells a customer how the order process work and FRAM's circular service. This section also lets the user go to the product page in the first step "order groceries" through a link. The last section "popular produce" displays all the current popular produces and has a carousel on both the desktop and mobile version. The customer can swipe the carousel if the desktop screen is small or on using a mobile. The "add to basket" buttons has no function connected to the basket in the header for this version.     

#### 1.3.3 The product page
The product page has two sections, the assortments and their partnering farms. The assortments sections displays all the products FRAM has to offer. This section has no function as well to add products to the basket, the buttons only provide visual feedback that they are clickable. The partnering farms section integrates a google map through iframe and the location is set to focus on Braastad Gaard, according to the design. The map is usable and selectable when shifting throught the page.

#### 1.3.4 The chat page
The chat page has one main section which are the chat window. This page integrates OpenAI as a chatbot that a customer can interact with. The chatbot always has a standard message and a logo beside it which welcome the customer first. The logo gives the customer a visible clue that this the FRAM chatbot they are talking to. The icon and color of the chatbot will always be different from the customer message in the conversation. The chatbot do not know about FRAM in the current version, but remembers conversation in the current session. The stages of the chatbot cycles between thinking, response or failed. In the thinking state three dots will be shown in the chat to before a response is generated. During thinking the send button is also disabled and changed to an cross icon. If response is successfully generated it will shown in the chat. If a responses failed, a error message will  be shown in the chat.

#### 1.3.5 Lighthouse final* reports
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
### 2.1 Open AI API key
#### Recommended before getting the API key: 
Create a folder called ENV and text file called key.txt. This is was used during the project to place the api key safely into a folder hidden from git during development and between testing. See section 4.0 Folder structure for more information.

#### How to attain the API key
1. First visit https://platform.openai.com/login .
2. Login or create an account.
3. After login, go to "Manage" on the left hand panel and then press "API keys".
4. At the top right corner, click `create new secret key`.
5. Name it FRAM, choose your project or default, and a expiration date.
6. Press `create key` and copy the key to the "key.txt" file in the ENV folder.
7. Optionally: Use an existing API key and copy the key to the "key.txt" file in the ENV folder.

#### Where to place the API key
1. Open the folder JavaScript in VS Code and click on Chat.js.
2. In the chat.js file the following code below.
```javascript
const API_KEY = "API_KEY_HERE";
```
3. Form the "key.txt" file or your existing API key, paste the key between the brackets. 
4. Start the project as described in "3.0 How to Run Locally" and visit the chat page to see if its working.

#### How to test the error message
1. Open the folder JavaScript in VS Code and click on Chat.js.
2. In the chat.js remove the API key between the brackets.
3. Start the project as described in "3.0 How to Run Locally" and visit the chat page.
4. Send a message in the chat  and the following message should appear `Failed to connect. Wait and try again later.`.

### 2.2 Google maps
The only prerequisite for using google maps in this solution is to have an active internet connection. No API keys or installments are need to make the map run as intended. 

### 2.3 Product data in JSON

#### Prerequisite:
To add more variable products you need to have available images of other products or download. New images should be WebP or other formats that reduces the size and ensure performance is maintained. New images should be placed in the "Images" folder. If the image is a link and not downloaded locally, make sure you have an active internet connection.

1. Open the folder JSON in VS Code and click on products.json.
2. Paste the code below into the product data after the latest product.
```JSON
{
    "prod_id": LATEST_ID_NUMBER,
    "prod_title": "TITLE_OF_PRODUCT",
    "prod_price": PRICE_NUMBER,
    "prod_amount": AMOUNT_NUMBER,
    "prodImg":"/Images/PRODUCT_IMAGE",
    "alt_img":"ALTERNATIVE_TEXT",
    "popular": TRUE or FALSE
} 
```
3. Edit the values for the product data as wanted and save the file.
4. Reload the page or start the application. 
5. View the new products on the landing page or the products page.

## 3 How to Run Locally
#### Prerequisite:
For this project Live Server has been actively used in development. Make sure you use Live Server or something similar to start the application. Go to extensions in VS Code and search for Live Server, find the one by Ritwick Dey, and install. Note: Google maps and the chat wont work without an active internet connection.

### 3.1 How to run the application for desktop
1. In the project root folder find `index.html` and open this file in VS Code.
2. In VS Code in the bottom tab to the right, find `Go Live`.
3. The application will start and open in the browser.
4. Navigate freely through the website.

### 3.2 How to run the application for mobil
1. Follow the same steps as in 3.1 (No need to start application again if its running).
2. Right click on the page and click inspect. 
3. From the tab bar at top of the browser find the size options.
4. Choose Tablet for to check first breakpoint or Mobile Large to Small.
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
Mention any known limitations, like no backend or database, and dependence on internet access for API calls.

## 6 Future Improvements
Your own ideas for expanding the solution, anything from UI improvements to extra features.