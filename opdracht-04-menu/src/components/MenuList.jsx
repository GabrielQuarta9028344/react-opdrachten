import { useState } from 'react';
import MenuItem from './MenuItem'
import menu from '../data.js'


const MenuList = () => {
    const [dishes, setDishes] =useState(menu);
    return ( <section>
        {dishes.map((dish) => (
            <MenuItem title={dish.title} price={dish.price} img={dish.img} desc={dish.desc} /> 
        ))}
    </section> );
}
 
export default MenuList;