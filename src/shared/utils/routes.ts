export const getRouteInfo = (route: string) => ({
  dataId: route.split(':')[1],
  queryParams: route.split('?')[1],
  anchor: route.split('#')[1],
  path: route.split(/[#?:]/)[0],
});
