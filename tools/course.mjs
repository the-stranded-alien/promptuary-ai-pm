// What the tools in tools/kit/ need to know about this course.
import { highlight } from './highlight.mjs'
import { readScenes } from './scenes.mjs'
export default {
  id: 'ai-pm', site: 'site', port: 8800,
  curly: true, // straight quotes in the text become curly ones
  highlight, scenes: readScenes, scenesFile: true,
  page: { // what search engines and shared links say
    description: "A course for people who own an AI feature: choose the use case, set its limits, test it with 30 cases, count the cost of a finished task, and decide on the launch. No code.",
    share: "AI Product Management, a course by Promptuary",
  },
  check: { // which lessons the browser check tries
    done: 'when-output-varies', next: ['value-hypothesis', 'baseline-before-build'], find: 'Wilson', drawing: 'problems-that-suit-ai', offline: 'ai-feature-brief',
    pictures: [['welcome', 1280], ['paths', 1280], ['map', 1280], ['problems-that-suit-ai', 1280], ['what-30-cases-tell-you', 1280], ['cost-per-completed-task', 1280], ['words', 1280], ['welcome', 390], ['what-30-cases-tell-you', 390], ['score-a-backlog', 390]],
  },
}
