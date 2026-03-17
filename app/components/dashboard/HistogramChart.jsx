import React from 'react'
import { Histogram } from '@ant-design/charts'

const HistogramChart = ({ title }) => {

  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/unemployment2.json',
    },
    style: {
      inset: 0.5
    },
    binField: 'rate',
    binNumber: 10,
    theme: 'dark',
    title
  };

  return (
    <div style={{ width: "19vw", height: "20vh" }}>
      <Histogram {...config} />
    </div>
  )
}

export default HistogramChart