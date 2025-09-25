const axios = require('axios');
const { envData } = require('../../config/config');

module.exports = class googleMapApi {
  getLatLong(addresslocation) {
    const requestUrl = `https://maps.googleapis.com/maps/api/geocode/json?address=${addresslocation}&key=${envData.GMAP_SECRET_KEY}`;

    return new Promise((resolve, reject) => {
      axios({
        url: requestUrl,
        method: 'GET',
      })
        .then((response) => {
          if (response.status !== 200 && response.status !== 202) {
            reject(
              new Error(
                `Expected status code 200, instead got ${response.status}`
              )
            );
          }
          const { data } = response;
          let address = {};

          if (data.results.length) {
            let city = data.results[0].address_components.find((e) =>
              e.types.includes('locality')
            );
            if (!city) {
              if (data.results[1])
                city = data.results[1].address_components.find((e) =>
                  e.types.includes('locality')
                );
              else city = '';
            }

            let state = data.results[0].address_components.find((e) =>
              e.types.includes('administrative_area_level_1')
            );
            if (!state) state = '';
            address = {
              city: city === '' ? '' : city.long_name,
              state: state === '' ? '' : state.long_name,
              latitude: data.results[0].geometry.location.lat,
              longitude: data.results[0].geometry.location.lng,
            };
          }
          resolve(address);
        })
        .catch((error) => {
          reject(error);
        });
    });
  }
};
