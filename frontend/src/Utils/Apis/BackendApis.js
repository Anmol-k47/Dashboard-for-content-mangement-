function BackendApi(endpoint) {
  const baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
  return `${baseUrl}/${endpoint}`;
}
export default BackendApi;
