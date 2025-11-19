import React from "react";
import axios from "axios"
import url from "./url";
export default class ReadComponent extends React.Component {
    constructor() {
        super()
        this.state = {
            products: [],
            status: 'Loading'
        }
    }
    componentDidMount() {
        axios.get(url + '/fetch')
            .then((posRes) => {
                console.log(posRes)
                this.setState({
                    products: posRes.data,
                    status: ''
                })
            }, (errRes) => {
                console.log(errRes)
            })
    }
    render() {
        return (
            <div className="container mt-2">
                <h1 className="text-secondary">Welcome to Read Component</h1>
                <table className="table table-bordered table-dark table-striped table-hover">
                    <thead>
                        <tr>
                            <th>Srno </th>
                            <th>P_id</th>
                            <th>P_name</th>
                            <th>P_cost</th>
                        </tr>
                    </thead>
                    <tbody>
                        {this.state.products.map((e, i) => (
                            <tr>
                                <td>{i + 1} </td>
                                <td>{e.p_id}</td>
                                <td>{e.p_name}</td>
                                <td>{e.p_cost}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <h1 className='text-danger'>{this.state.status} </h1>
            </div>
        )
    }
}