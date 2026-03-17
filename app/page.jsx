'use client'
import { Flex, theme } from 'antd'
import Histogram from './components/dashboard/HistogramChart'
import PieChart from './components/dashboard/PieChart'
import dynamic from 'next/dynamic';
import TableComponent from './components/dashboard/TableConmponent'

// Jangan import WorldMap biasa, pakai ini:
const WorldMap = dynamic(
  () => import('./components/dashboard/WorldMap'),
  { ssr: false }  // ← ini yang matiin SSR untuk komponen ini
);


const Home = () => {
  const { token: { colorBgBase } } = theme.useToken();

  return (
    <Flex gap='middle' justify='center'>
      {/* left side */}
      <Flex gap='medium' vertical style={{width: '40vw'}}>
        {/* <BarChart data={data} title={{title: "hello", subtitle: "subtitle", align: "center", titleFontSize: 20}} /> */}
        <Flex align='center' justify='center' style={{width: '40vw', height: '40vh', background: colorBgBase}}>
          <WorldMap zoom={13} center={[-6.2, 106.816666]} mapKey='JKT' />
        </Flex>
        <Flex gap='middle' justify='space-between'>
          <div style={{background: colorBgBase}}><Histogram  title={{title: 'Failed SSH logins'}}/></div>
          <div style={{background: colorBgBase}}><Histogram title={{title: 'ANT alert'}}/></div>
        </Flex>
      </Flex>

      {/* right side */}
      <Flex gap='middle'>
        <div style={{background: colorBgBase}}>
          <PieChart title={{title: 'Top Attack'}} />
          <TableComponent />
        </div>
        <div style={{background: colorBgBase}}>
          <PieChart title={{title: 'Top Attacker IP'}} />
          <TableComponent />
        </div>
      </Flex>
    </Flex>
  );
}

export default Home;