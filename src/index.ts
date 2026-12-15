import { defineCommand, runMain } from "citty"

runMain(defineCommand({
  args: {
    id: {
      type: "string",
      description: "",
      required: true
    }
  },

  run({ args }) {
    console.log(args.id)
  }
}))
