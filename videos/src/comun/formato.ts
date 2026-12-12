/** Número con punto de miles y coma decimal, como se escribe en Chile. */
export const numeroChileno = (valor: number, decimales = 0) => {
  const [entero, fraccion] = valor.toFixed(decimales).split(".");
  const conMiles = entero.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return fraccion ? `${conMiles},${fraccion}` : conMiles;
};
