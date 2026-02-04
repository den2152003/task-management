const Task = require("../model/task.model.js");

const paginationHelper = require("../../../helper/pagination.js");
const searchHelper = require("../../../helper/search.js");

module.exports.index = async (req, res) => {
    const find = {
        $or:{
            createdBy: req.user.id,
            listUser: req.user.id
        },
        deleted: false
    };

    if (req.query.status)
        find.status = req.query.status;

    const sort = {};

    if (req.query.sortKey && req.query.sortValue)
        sort[req.query.sortKey] = req.query.sortValue

    let objectPagination = {
        currentPage: 1,
        limitItem: 2
    };

    const countTask = await Task.countDocuments(find);

    paginationHelper(objectPagination, req.query, countTask);

    const objectSearch = searchHelper(req.query);

    if (objectSearch.reg) {
        find.title = objectSearch.reg;
    }

    const task = await Task.find(find)
        .sort(sort)
        .limit(objectPagination.limitItem)
        .skip(objectPagination.skip);

    res.json(task);
};

module.exports.detail = async (req, res) => {
    try {
        const id = req.params.id;

        const task = await Task.findOne({
            _id: id,
            deleted: false
        });

        res.json(task);
    } catch (error) {
        res.json("Không tìm thấy!");
    }
};

module.exports.changeStatus = async (req, res) => {
    try {
        const id = req.params.id;
        const status = req.body.status;
        console.log(req.body);
        await Task.updateOne({ _id: id }, { status: status });

        res.json({
            code: 200,
            message: "cập nhật thành công"
        });
    } catch (error) {
        res.json({
            code: 400,
            message: "Không tìm thấy!"
        });
    }
};

module.exports.changeMulti = async (req, res) => {
    try {
        const { ids, key, value } = req.body;

        switch (key) {
            case "status":
                await Task.updateMany({
                    _id: { $in: ids }
                }, {
                    status: value
                });

                res.json({
                    code: 200,
                    message: "cập nhật thành công"
                });
                break;
            case "delete":
                await Task.updateMany({
                    _id: { $in: ids }
                }, {
                    deleted: true,
                    deletedAt: new Date()
                });

                res.json({
                    code: 200,
                    message: "Xóa thành công"
                });
                break;
        }


    } catch (error) {
        res.json({
            code: 400,
            message: "Không tìm thấy!"
        });
    }
};

module.exports.create = async (req, res) => {
    try {
        if (req.body.id == "") {
            const countTasks = await Task.countDocuments();
            req.body.id = countTasks + 1;
        } else {
            req.body.id = parseInt(req.body.id);
        }

        req.body.createdBy = req.user.id;

        const task = new Task(req.body);

        const data = await task.save();

        res.json({
            code: 200,
            message: "Thành công!",
            data: data
        });
    } catch (error) {
        res.json({
            code: 400,
            message: "Không tìm thấy!"
        });
    }
};

module.exports.edit = async (req, res) => {
    try {
        const id = req.params.id;

        await Task.updateOne({_id: id}, req.body);

        res.json({
            code: 200,
            message: "Thành công!"
        });
    } catch (error) {
        res.json({
            code: 400,
            message: "Không tìm thấy!"
        });
    }
};

module.exports.delete = async (req, res) => {
    try {
        const id = req.params.id;

        await Task.updateOne({
            _id: id
        }, {
            deleted: true,
            deletedAt: new Date()
        });

        res.json({
            code: 200,
            message: "Thành công!"
        });
    } catch (error) {
        res.json({
            code: 400,
            message: "Không tìm thấy!"
        });
    }
};