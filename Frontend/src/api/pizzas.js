import api from './axiosInstance';

export const getMenuPizzas = () =>
  api.get('/pizzas');

export const getBuilderOptions = () =>
  api.get('/inventory/options');
