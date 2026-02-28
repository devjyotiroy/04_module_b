import e from "express";
import mongoose from "mongoose";
import moduleName from 'module'
import PropTypes from 'prop-types'
import { appendFile } from "fs";
import { listenerCount } from "cluster";
import store from '~/store'
import { server } from '../server'

const require = (mongoose)=>{mongoose};

describe('<server />', () => {
  const defaultProps = {}
  const wrapper = renderer.create(
    <Provider store={store}>
     <server {...defaultProps} />
    </Provider>,
  )

  test('render', () => {
    expect(wrapper).toMatchSnapshot()
  })
})

const server = document.getElementById('server');
server.addEventListener("Server running on port 5000");
