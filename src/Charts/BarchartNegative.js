import React from "react";
import ReactEcharts from "echarts-for-react";

const BarchartNegative = (props) => {
  console.log(props.xaxis);
  return (
    <div>
      <ReactEcharts
        theme=""
        option={{
          legend: {
            data: ["O+", "O-", "OI", "NC"],
            orient: "horizontal",
            right: 20,
          },
          title: {
            left: "center",
            text: props.title,
            textStyle: {
              fontSize: 28,
              fontFamily: "Times New Roman",
            },
            // subtext: 'Fake data'
          },

          color: [props.customColor],
          tooltip: {
            trigger: "axis",
            axisPointer: {
              type: "shadow",
            },
          },

          grid: {},
          xAxis: [
            {
              type: "category",
              data: props.xaxis,
              name: props.xaxisname,
              nameGap: 45,
              nameLocation: "middle",
              nameTextStyle: {
                fontSize: 22,
                fontFamily: "Times New Roman",
                color: "#003366",
              },
              axisLabel: {
                interval: 0, // This will display all labels.
                rotate: 0,
                fontSize: 20,
                fontFamily: "Times New Roman", // Adjust the rotation angle to make the labels slant for better visibility.
                // Add some margin to prevent the labels from being cut off.
              },
            },
          ],
          yAxis: [
            {
              type: "value",
              name: "Nos",
              nameGap: 95,
              nameLocation: "middle",
              nameTextStyle: {
                fontSize: 22,
                fontFamily: "Times New Roman",
                color: "#003366",
              },
              axisLabel: {
                // formatter: props.valueformat,
                fontSize: 20,
                fontFamily: "Times New Roman",
              },
            },
          ],
          series: [
            {
              name: "O+",
              type: "bar",
              barWidth: props.barwidth,
              itemStyle: {
                color: "#009978",
              },
              label: {
                show: true,
                position: "top", // Position the value at the top of the bar
                fontSize: 14,
                fontFamily: "Times New Roman",
                color: "#000",
              },
              emphasis: {
                focus: "series",
              },
              data: props.positive,
              showBackground: true,
              backgroundStyle: {
                color: "rgba(0,0,0,0.03)",
              },
            },
            {
              name: "O-",
              type: "bar",
              barWidth: props.barwidth,
              itemStyle: {
                color: "#ffa500",
              },
              label: {
                show: true,
                position: "top", // Position the value at the top of the bar
                fontSize: 14,
                fontFamily: "Times New Roman",
                color: "#000",
              },
              emphasis: {
                focus: "series",
              },
              data: props.negative,
              showBackground: true,
              backgroundStyle: {
                color: "rgba(0,0,0,0.03)",
              },
            },
            {
              name: "OI",
              type: "bar",
              barWidth: props.barwidth,
              itemStyle: {
                color: "#ffe066",
              },
              label: {
                show: true,
                position: "top", // Position the value at the top of the bar
                fontSize: 14,
                fontFamily: "Times New Roman",
                color: "#000",
              },
              emphasis: {
                focus: "series",
              },
              data: props.OI,
              showBackground: true,
              backgroundStyle: {
                color: "rgba(0,0,0,0.03)",
              },
            },

            {
              name: "NC",
              type: "bar",
              barWidth: props.barwidth,
              itemStyle: {
                color: "red",
              },
              label: {
                show: true,
                position: "top", // Position the value at the top of the bar
                fontSize: 14,
                fontFamily: "Times New Roman",
                color: "#000",
              },
              emphasis: {
                focus: "series",
              },
              data: props.NC,
              showBackground: true,
              backgroundStyle: {
                color: "rgba(0,0,0,0.03)",
              },
            },
          ],
        }}
        style={{ width: "100%", height: Number(props.chartHeight) }}
      />
    </div>
  );
};

export default BarchartNegative;
