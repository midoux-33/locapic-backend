var express = require('express');
var router = express.Router();

require('../models/connection');
const Place = require('../models/place')
const { checkBody } = require('../modules/checkBody')

router.post('/', (req, res) => {
    const {nickname, name, latitude, longitude } = req.body
    if (!checkBody(req.body, ['nickname', 'name', 'latitude', 'longitude'])) {
    res.json({ result: false, error: 'Missing or empty fields' });
    return;
  }

  const newPlace = new Place({
    nickname: nickname,
    name: name,
    latitude: latitude,
    longitude: longitude,
  });

  newPlace.save().then(newplace => {
    res.json({ result: true, newPlace:newplace})
  })

})

router.get('/:nickname', (req,res) => {
    const { nickname } = req.params;

      if (!checkBody(req.params, ['nickname'])) {
    res.json({ result: false, error: 'Missing or empty fields' });
    return;
      }

    Place.find({nickname})
    .then((data) => {
        if(data) {
            res.json({ result: true, places: data})
        } else {
            res.json({ result : true, empty:true , error: 'User not found'})
        }
    })
})

router.delete('/', (req,res) => {
    const {nickname, name}= req.body

    if (!checkBody(req.body,['nickname', 'name'])) {
    res.json({ result: false, error: 'Missing or empty fields'})
    return;
  }

  Place.deleteOne({
    nickname:nickname,
    name:name
  })
  .then(deleteDoc => {
    if(deleteDoc.deletedCount > 0) {
        res.json({ result: true , delet:name})
    } else {
        res.json({ result: false})
    }
  })
})

module.exports = router;
