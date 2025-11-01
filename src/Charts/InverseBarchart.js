import React from "react";
import ReactECharts from "echarts-for-react";
import echarts from "echarts/lib/echarts";
import "echarts/lib/chart/bar";
import "echarts/lib/component/tooltip";
import "echarts/lib/component/title";
import "echarts/lib/component/legend";
import "echarts/lib/component/toolbox";

const InverseBarChart = (props) => {
  console.log(props.xaxis);
  const seriesLabel = {
    position: "right",
    show: true,
    fontSize: 20,
  };
  const option = {
    // title: {
    //   text: 'Weather Statistics'
    // },

    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
    },

    grid: {
      left: 350,
    },
    toolbox: {
      show: true,
      feature: {
        saveAsImage: {},
      },
    },
    xAxis: {
      type: "value",
      name: "Nos",
      nameLocation: "middle",
      nameGap: 40,
      axisLabel: {
        formatter: "{value}",
        fontSize: 18,
        fontFamily: "Times New Roman",
      },
      nameTextStyle: {
        fontSize: 20,
        fontFamily: "Times New Roman",
        color: "#003366",
      },
    },
    yAxis: {
      type: "category",

      inverse: true,
      name: "Department",
      nameLocation: "middle",
      nameGap: 250,
      data: props.yaxis,
      axisLabel: {
        margin: 20,
        fontSize: 20,
        fontFamily: "Times New Roman",
      },
      nameTextStyle: {
        fontSize: 22,
        fontFamily: "Times New Roman",
        color: "#003366",
      },
    },
    series: [
      {
        name: "Points",
        type: "bar",
        barWidth: 25,
        label: seriesLabel,
        data: props.xaxis,
        itemStyle: {
          color: "#003366",
        },
      },
    ],
  };
  option.series[0].data.sort((a, b) => b - a);
  return (
    <ReactECharts
      echarts={echarts}
      option={option}
      style={{ height: Number(props.chartHeight), width: "100%" }}
    />
  );
};

export default InverseBarChart;
