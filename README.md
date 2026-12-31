# ShopNest: E-commerce Frontend with Redux Toolkit

Week 05 Minor Project. Built with React, Vite, Redux Toolkit, React Router and the DummyJSON API.

## Features
- Home page with featured products, navigation and search
- Product grid with search, category filter and price sort
- Product details with image gallery
- Cart: add, remove, change quantity, total items and price
- Cart saved in localStorage
- Loading and error states, responsive layout

## Run
    git clone https://github.com/DiwakarSolution/ShopNest.git
    npm install
    npm run dev

## State management
- `store/index.js`: configures the store
- `store/productsSlice.js`: fetches products with `createAsyncThunk`
- `store/cartSlice.js`: cart actions, reducers and selectors
- Components use `useSelector` to read and `useDispatch` to update

## Folders
    src/components  reusable UI
    src/pages       one file per route
    src/store       Redux slices
    src/services    API call
    src/assets      static files
