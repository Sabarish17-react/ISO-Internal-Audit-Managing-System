import React from "react";
import ReactEcharts from "echarts-for-react";

const DoughnutChartRounded = (props) => {
  const colorMapping = {
    "O+": "#009978",
    "O-": "#ffa500",
    OI: "#ffe066",
    NC: "red",
  };

  // Ensure chartdata is defined and is an array
  const chartDataWithColors = Array.isArray(props.chartdata)
    ? props.chartdata.map((item) => ({
        ...item,
        itemStyle: {
          color: colorMapping[item.name] || "#000000", // default to black if no color found
        },
      }))
    : [];

  return (
    <ReactEcharts
      option={{
        title: {
          text: props.title,
          left: "center",
        },
        tooltip: {
          trigger: "item",
        },
        toolbox: {
          show: true,
          feature: {
            mark: { show: true },
            dataView: { show: false, readOnly: false },
            restore: { show: false },
            saveAsImage: { show: false },
          },
        },
        legend: {
          top: "bottom",
          left: "center",
        },
        series: [
          {
            type: "pie",
            radius: [props.innerRadius, props.outterRadius],
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: 10,
              borderColor: "#fff",
              borderWidth: 2,
            },
            label: {
              show: false,
              formatter: "{c}",
              position: "center",
            },
            emphasis: {
              label: {
                show: true,
                fontSize: 40,
                fontWeight: "bold",
              },
            },
            labelLine: {
              show: true,
            },
            data: chartDataWithColors,
          },
        ],
      }}
      style={{ height: Number(props.chartHeight), width: "100%" }}
    />
  );
};

export default DoughnutChartRounded;
