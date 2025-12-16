
.PHONY: default clean run

default: bin/main.js bin/data.js


bin/%.js: src/%.ts
	tsc --lib es6,dom --outDir bin $^

clean:
	rm -rf bin/*

run: bin/main.js
	node $^
