const fs = require('fs');
const path = require('path')
let movies = JSON.parse(fs.readFileSync(path.join(__dirname, '../Data/movies.json')));
exports.getAllMovies = (req, res) => {
    res.status(200).json({
        status : "success",
        count : movies.length,
        data : {
            movies : movies
        }
    })
};

exports.getMovie = (req, res) => {
    let id = req.params.id * 1;
    let movie = movies.find(el => el.id === id)
    if (!movie) {
        return res.status(404).json({
            status : "fail",
            message : `The movie with id ${id} is not found!`
        })
    } res.status(200).json({
        status: "success",
        data : {
            movie : movie
        }
    })
}


exports.createMovie = (req, res) => {
    let newId = movies[movies.length - 1].id + 1
    let newMovie = Object.assign({id :newId}, req.body);
    movies.push(newMovie);
    fs.writeFile('../Data/movies.json', JSON.stringify(movies), () => {
           res.status(200).json({
        status : "success",
        data : {
            movie : newMovie
        }
    })
    })
 
}

exports.updateMovie = (req, res) => {
    let id = req.params.id*1
    let movieToUpdate = movies.find(el => el.id === id)
    if (!movieToUpdate) {
        return res.status(404).json({
            status : 'fail',
            message : `Movie with id ${id} is not found !`
        })  
    }   
        let index = movies.indexOf(movieToUpdate);
        Object.assign(movieToUpdate, req.body);
        movies[index] = movieToUpdate;
        fs.writeFile('../Data/movies.json', JSON.stringify(movies), () => {
             res.status(200).json({
                 status : 'success',
                 data : {
                 movie : movieToUpdate
        }
    })
 })
    
}

exports.DeleteMovie = (req, res) => {
    let id = req.params.id * 1;
    let movieToDelete = movies.find(el => el.id === id);
    if (!movieToDelete) {
        return res.status(404).json({
            status : 'fail',
            message : `movie with this id ${id} is not found !`
        })
    }
    let index = movies.indexOf(movieToDelete)
    movies.splice(index, 1);
    fs.writeFile('../Data/movies.json', JSON.stringify(movies), () => {
        console.log('Movie with ID' + id + ' is deleted Successfully !')
        res.status(200).json({
            status : "success",
            data : {
                movie : null
            }
        })
    })
}