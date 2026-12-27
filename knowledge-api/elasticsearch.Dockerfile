FROM docker.elastic.co/elasticsearch/elasticsearch-wolfi:9.6.0
# 단일 노드 검색에 쓰지 않는 외부 데이터 연동과 Watcher를 제외한다. 경보는 Prometheus가 담당한다.
USER 0
RUN apk upgrade --no-cache \
    && apk add --no-cache glibc-2.44=2.44-r39 glibc-2.44-locale-posix=2.44-r39 \
        ld-linux-2.44=2.44-r39 libcrypt1-2.44=2.44-r39 \
        openssl-4.0-libcrypto=4.0.4-r6 openssl-4.0-libssl=4.0.4-r6 \
    && rm -rf modules/esql-datasource-iceberg modules/x-pack-watcher
USER 1000:0
RUN bin/elasticsearch-plugin install --batch analysis-nori
