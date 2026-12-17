.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1297 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1297 demo

grafico:
	./bin/ara1297 grafico > assets/grafico.svg

serve:
	./bin/ara1297 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1297 grafico > $${TMPDIR:-/tmp}/ara1297-grafico-check.svg
	diff assets/grafico.svg $${TMPDIR:-/tmp}/ara1297-grafico-check.svg
	./bin/ara1297 demo > /dev/null
	./bin/ara1297 analyze exemplo/lojas.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
