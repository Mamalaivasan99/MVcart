class APIFeatures{
    constructor(query, queryStr){
        this.query =query,
        this.queryStr = queryStr
    }

     search(){
        let keyword = this.queryStr.keyword?{
        name: {
            $regex:this.queryStr.keyword,
            $options:'i'
        }}:{};

        this.query.find({...keyword})
        return this
    }

   filter() {
    let queryStrCopy = { ...this.queryStr };

    let removeFields = ['keyword', 'page', 'limit'];
    removeFields.forEach(field => delete queryStrCopy[field]);

    let queryObj = {};

    for (let key in queryStrCopy) {
        const value = queryStrCopy[key];
        const match = key.match(/^(.+)\[(gt|gte|lt|lte)\]$/);  // Match keys like price[gt]
        
        if (match) {
            const field = match[1]; // e.g., price
            const operator = `$${match[2]}`; // e.g., $gt

            if (!queryObj[field]) {
                queryObj[field] = {};
            }
            queryObj[field][operator] = Number(value);
        } else {
            queryObj[key] = value;
        }
    }

    this.query.find(queryObj);

    console.log(queryObj); // 👉 { price: { $gt: 10, $lt: 150 } }

    return this;
}

paginate(resPerPage){
    const currentPage = Number(this.queryStr.page) || 1;
    const skip = resPerPage * (currentPage -1);
    this.query.limit(resPerPage).skip(skip);
    return this 
}
}


module.exports = APIFeatures