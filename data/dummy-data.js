import Category from '../models/category';
import Meal from '../models/meal';

export const CATEGORIES = [
  new Category('c1', 'Calls', '#f5428d', 'https://i.pinimg.com/736x/84/4e/8c/844e8cd4ab26c82286238471f0e5a901.jpg'),
  new Category('c2', 'Camera', '#f54242', 'https://cdn0.iconfinder.com/data/icons/apple-apps/100/Apple_Camera-512.png'),
  new Category('c3', 'Messages', '#f5a442', 'https://cdn0.iconfinder.com/data/icons/apple-apps/100/Apple_Messages-512.png'),
  new Category('c4', 'Music', '#f5d142', 'https://i.pinimg.com/736x/46/70/dc/4670dcfa605291cc36999c3bf1d5296f.jpg'),
  new Category('c5', 'Photos', '#368dff', 'https://i.pinimg.com/736x/e2/bc/2b/e2bc2b005d593253f62a4727d3da5d4f.jpg'),

];

export const MEALS = [
  new Meal(
    'm1',
    ['c1'],
    'Make calls from Here'
  ),

  new Meal(
    'm2',
     ['c2'],
    'Welcome to the camera app'
  ),

  new Meal(
    'm3',
     ['c3'],
    'Welcome to your Messages'

  ),

  new Meal(
    'm4',
    ['c4'],
    'Welcome to the Music Selection Screen'
  ),

  new Meal(
    'm5',
    ['c5'],
    'Welcome to the Photos Screen'
  ),


];
