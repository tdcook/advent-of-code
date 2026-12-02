(ns dev.trevorcook.advent-2026.common
  (:require
   [clojure.java.io :as io]
   [clojure.string :as str]))

(defn- resource-url [day]
  (let [name (if (int? day)
                    (format "%02d" day)
                    day)]
  (io/resource (str "input-day-" name ".txt"))))

(defn input-string [day] (-> day resource-url slurp str/trim))

(defn input-lines [day]
  (with-open [rdr (io/reader (resource-url day))]
    (into [] (line-seq rdr))))
