const spec = {
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",

  "data": {
    "values": [
      {"team": "Australia", "wins": 60},
      {"team": "India", "wins": 55},
      {"team": "England", "wins": 48}
    ]
  },

  "mark": "bar",

  "encoding": {
    "x": {"field": "team", "type": "nominal"},
    "y": {"field": "wins", "type": "quantitative"}
  }
};

vegaEmbed("#chart", spec);