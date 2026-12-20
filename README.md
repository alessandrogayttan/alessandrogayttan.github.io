# Alessandro Gaytán · Full-stack developer

I build appointment and enrollment systems in Python, PHP and JavaScript. I also evaluate AI assistants that interact with external tools.

[Portfolio](https://alessandrogayttan.github.io/) · [Professional profile](https://alessandrogayttan.github.io/resume.html) · [Discuss a project](mailto:alessandrogayttan@gmail.com)

## Explore the work

| Project | What to try | Scope |
| --- | --- | --- |
| [Inpulso 43](https://inpulso43.com/campus) | Find a workshop by topic and open the course page. | Public campus |
| [Alessia](https://alessandrogayttan.github.io/case-alessia.html#demo) | Switch between appointment, workshop and staff handoff conversations. | Illustrative walkthrough, private implementation |
| [Agent Reliability Lab](https://alessandrogayttan.github.io/agent-lab/) | Compare two policies on a duplicate webhook. | [Independent simulator and CLI](agent-lab/) |
| [Group transfer](https://alessandrogayttan.github.io/demo/?lang=en) | Change a booking without losing the deposit. | [Browser prototype](demo/) |
| [School enrollment](https://alessandrogayttan.github.io/demo/?caso=escuela&lang=en) | Pick two workshop days and download attendance lists. | [Browser prototype](demo/) |

The booking prototypes use sample records, run in memory and make no reservations, charges or external API calls. The Spanish and English interfaces share the same rules. The public repository contains only the demonstration code for those flows. Customer records and private integrations are excluded.

## Local preview and tests

Serve the repository root with Python 3. The tests use the built-in Node.js 20+ test runner and have no third-party dependencies.

```sh
python3 -m http.server 8765 --bind 127.0.0.1
# In a second terminal
node --test agent-lab/tests/*.test.mjs demo/*.test.mjs
```

Open [the local portfolio](http://127.0.0.1:8765) or [the booking demos](http://127.0.0.1:8765/demo/). The live system would also need server-side authorization, persistence and transactional seat allocation.

## Maintenance

The portfolio runs on GitHub Pages. See [domain setup](DOMAIN-SETUP.md) and [lab documentation](agent-lab/README.md). Keep personal contact details separate from the public business channel in the Alessia walkthrough.
