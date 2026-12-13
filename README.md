# SACHA MORGESE MP FRONTEND TEST

Hey there reader who might be interested in this application. Please know that this was considered a failed test from the
company who asked me to make it so have a look at your own risk. I think it's pretty good but, hey, what do I know! :)
Regardless, I hope it helps!

## How to run

```shell
npm i
npm run start:dev
```

navigate to http://localhost:3000 if your browser doesn't do it automatically'

## Libraries used

Create React App for wiring the basic front-end app
Styled Components for styling
React Router for Routing
FontAwesome for icons
TypeScrypt for type checking
Eslint and prettier for code quality
Lint-staged for automating linting
Concurrently to run multiple scripts (and ke sure they work on all environments)

## STEPS

Created a frontend application using react-create-app
Added some configuration to the repo for installing/running/linting
Added Frontend libraries (React Router, Styled Components)
Added centralized state with React context.
Created Grid
Created ItemList page
Created ItemCard component
Worked on Search bar and implemented search
Added rest of top header
Added categories and category selection logic
Styled rest of header
Create circle with camera icon
Added Item Description page
Added scroll to top utility

## REASONING

I decided to go with React simply because it is the UI framework/library I am most experienced with.
I also decided to stick with the LTS edition of node, so I put an .nvmrc file in the root and changed the engine field in
`package.json`
I went with concurrently to run both frontend and backend with a single command and used it for installing dependencies
and running both applications from the root folder.
Since it was requested of me to style a page as close as possible to an image, I didn't use any CSS libraries such as
Bootstrap or Tailwind, but decided to use Styled Components instead to be able to customize the style using JS.
Next, I added a route for Error Handling since React Router V6 offers a very simple way to add one and it helps in development
Finally, I added the state using React Context. The application was simple enough to not need a centralized state, but
creating it with the idea of it being scalable, I decided to add a simple state.
The choice of context is simple: Simplicity and bundle size. It's included in React and requires almost no boilerplate.

I decided to use the iPhone SE as a target, but I also made sure phones up to 320px in width would still be able to
see two columns on the grid.

Starting to work on the item list without clear sizing, I decided to make it responsive to a certain extent. I want the page
to look like on the pictures when in mobile mode, but also to be able to scale it for desktop in the hypothetical future.

For that, not being constrained by legacy code, I'm using a simple grid built in CSS. This grid is relatively content
agnostic, but the component API is also very limited seen the way I'm using it.
I then proceeded to create the card items that fill the grid.

I created a search bar component imagining it would be re-used somewhere else, but decided not to abstract
the header in the page since that would require some props drilling or extra state to wire up the search feature.
The search is handled by the parent, ItemList page, which holds the searched value in its state and passed down the setter
function to the Search component.

After that, I started working on styling the header. I tend to work on logic first and then style, but one component at the time.
I don't like splitting the two tasks completely, especially when using a CSS in JS library where the two concerns are often
intertwined.
I added the logic for filtering items by category and styled the rest of the page.

The circle with camera icon is its own component, again, with the idea in mind it will be reused somewhere else.
It's positions at the bottom right of the screen. I couldn't find an icon similar to the one in the example images, so I
got a different one and tried my best to make it look somehow similar.
With this the list items page is over and can move to the item details page.

For the ItemDetails, I thought of a strategy in which if the item is already in the state, we show it while we wait to load
from the API. Since I liked the idea, I also retroactively integrated it inside the Item list page. If we reload the page
we'll briefly see a loading spinner before seeing the components.

For both page there is also some very basic error handling, with a message showing in case of an error.

The Item Details page was more straightforward, being mostly presentational and without any particular logic.

After that and making sure everything works properly, just did some style changing and code cleaning/fixing. I don't want to overdo it
and spend more than the allotted time adding more than required, but I'm more than happy to answer any question you might have about it.
